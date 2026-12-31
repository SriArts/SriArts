import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { escapeHtml, sendMail } from "@/lib/mail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Razorpay calls this URL when an order is paid, even if the customer closed the tab before
// returning to the site. Set it up in the Razorpay Dashboard (see docs/LAUNCH-CHECKLIST.md).
export async function POST(req: Request) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook not configured." }, { status: 503 });

  // The signature is computed over the exact raw body, so read it as text first.
  const raw = await req.text();
  const given = req.headers.get("x-razorpay-signature") ?? "";
  const expected = createHmac("sha256", secret).update(raw).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(given);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return NextResponse.json({ error: "Bad signature." }, { status: 400 });
  }

  let event: {
    event?: string;
    payload?: {
      order?: { entity?: { id?: string; amount_paid?: number; notes?: Record<string, string> } };
      payment?: { entity?: { id?: string } };
    };
  };
  try {
    event = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid body." }, { status: 400 });
  }

  // Only act on "order paid"; acknowledge everything else so Razorpay does not retry.
  if (event.event !== "order.paid") return NextResponse.json({ ok: true, ignored: true });

  const order = event.payload?.order?.entity;
  const paymentId = event.payload?.payment?.entity?.id ?? "";
  const n = order?.notes ?? {};
  const amount = ((order?.amount_paid ?? 0) / 100).toLocaleString("en-IN");
  const row = (k: string, v: string) =>
    `<tr><td style="padding:4px 12px 4px 0;color:#7a5a50">${k}</td><td><b>${escapeHtml(v)}</b></td></tr>`;

  const mail = await sendMail({
    key: order?.id ? `paid-${order.id}` : undefined,
    subject: `New paid order ₹${amount} – ${n.name ?? ""}`,
    replyTo: n.email,
    html: `<h2>New SriArts order (payment confirmed)</h2>
<table>
${row("Amount paid", "₹" + amount)}
${row("Items", n.items ?? "")}
${row("Name", n.name ?? "")}
${row("Phone", n.phone ?? "")}
${row("Email", n.email ?? "")}
${row("Address", `${n.address ?? ""}, ${n.city ?? ""}, ${n.state ?? ""} ${n.pincode ?? ""}`)}
${row("Razorpay order", order?.id ?? "")}
${row("Razorpay payment", paymentId)}
</table>
<p>Shipping: free (India). Pieces are handmade to order, so confirm the timeline with the customer.</p>`,
  });
  // An error makes Razorpay call again later, so a short email outage does not lose the order alert.
  if (mail.reason === "failed") return NextResponse.json({ error: "Email was not sent." }, { status: 500 });

  return NextResponse.json({ ok: true });
}
