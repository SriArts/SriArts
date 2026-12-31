import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { escapeHtml, sendMail } from "@/lib/mail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Confirms the payment signature after Razorpay Checkout succeeds, then emails
// the order details (customer + address + items) to SriArts.
export async function POST(req: Request) {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    return NextResponse.json({ error: "Payments are not configured." }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const orderId = String(body.razorpay_order_id ?? "");
  const paymentId = String(body.razorpay_payment_id ?? "");
  const signature = String(body.razorpay_signature ?? "");
  if (!orderId || !paymentId || !signature) {
    return NextResponse.json({ error: "Missing payment details." }, { status: 400 });
  }

  const expected = createHmac("sha256", keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return NextResponse.json({ error: "Payment could not be verified." }, { status: 400 });
  }

  // Signature is valid. If the webhook is configured it sends the order email, so skip it here
  // to avoid duplicates. Otherwise email from here (looking the order up for trusted data).
  if (process.env.RAZORPAY_WEBHOOK_SECRET) {
    return NextResponse.json({ ok: true, orderId, paymentId });
  }
  try {
    const res = await fetch(`https://api.razorpay.com/v1/orders/${encodeURIComponent(orderId)}`, {
      headers: {
        Authorization: "Basic " + Buffer.from(`${keyId}:${keySecret}`).toString("base64"),
      },
    });
    if (res.ok) {
      const order = (await res.json()) as {
        amount: number;
        notes?: Record<string, string>;
      };
      const n = order.notes ?? {};
      const row = (k: string, v: string) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#7a5a50">${k}</td><td><b>${escapeHtml(v ?? "")}</b></td></tr>`;
      await sendMail({
        key: `paid-${orderId}`,
        subject: `New paid order ₹${(order.amount / 100).toLocaleString("en-IN")} – ${n.name ?? ""}`,
        replyTo: n.email,
        html: `<h2>New SriArts order</h2>
<table>
${row("Amount paid", "₹" + (order.amount / 100).toLocaleString("en-IN"))}
${row("Items", n.items ?? "")}
${row("Name", n.name ?? "")}
${row("Phone", n.phone ?? "")}
${row("Email", n.email ?? "")}
${row("Address", `${n.address ?? ""}, ${n.city ?? ""}, ${n.state ?? ""} ${n.pincode ?? ""}`)}
${row("Razorpay order", orderId)}
${row("Razorpay payment", paymentId)}
</table>
<p>Shipping: free (India). All pieces are handmade to order – confirm timelines with the customer.</p>`,
      });
    }
  } catch (err) {
    // The payment is already verified; a failed email must not fail the order.
    console.error("Order email failed", err);
  }

  return NextResponse.json({ ok: true, orderId, paymentId });
}
