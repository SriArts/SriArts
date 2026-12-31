import { NextResponse } from "next/server";
import { getFreshShop } from "@/lib/shop-server";
import { parseCustomer, parseItems } from "@/lib/validate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Creates a Razorpay order. The amount is computed HERE from the catalogue,
// never taken from the browser.
export async function POST(req: Request) {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    return NextResponse.json(
      { error: "Online payment is not available right now. Please contact SriArts to order." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const { items: rawItems, customer: rawCustomer, total: shownTotal } = (body ?? {}) as Record<string, unknown>;

  const customer = parseCustomer(rawCustomer);
  if (typeof customer === "string") {
    return NextResponse.json({ error: customer }, { status: 400 });
  }
  let shop: Awaited<ReturnType<typeof getFreshShop>>;
  try {
    shop = await getFreshShop();
  } catch (err) {
    console.error("Could not read the shop settings", err);
    return NextResponse.json(
      { error: "Could not start the payment. Please try again in a moment." },
      { status: 503 },
    );
  }
  const parsed = parseItems(rawItems, shop);
  if (typeof parsed === "string") {
    return NextResponse.json({ error: parsed }, { status: 400 });
  }

  // The price may have changed since the customer opened the page.
  if (shownTotal !== undefined && shownTotal !== parsed.total) {
    return NextResponse.json(
      { error: "A price has changed. Please reload the page to see the new total." },
      { status: 409 },
    );
  }

  const amountPaise = parsed.total * 100;

  // Razorpay notes: max 15 keys, each value up to 256 characters.
  const notes: Record<string, string> = {
    name: customer.name,
    email: customer.email,
    phone: customer.phone,
    address: customer.address,
    city: customer.city,
    state: customer.state,
    pincode: customer.pincode,
    items: parsed.summary,
    shipping: "Free (India)",
  };

  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    signal: AbortSignal.timeout(10_000),
    headers: {
      Authorization: "Basic " + Buffer.from(`${keyId}:${keySecret}`).toString("base64"),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: amountPaise,
      currency: "INR",
      receipt: `sa_${Date.now()}`,
      notes,
    }),
  }).catch((err) => {
    console.error("Razorpay could not be reached", err);
    return null;
  });

  if (!res?.ok) {
    // Razorpay's reason (never contains our keys), visible in Vercel Logs.
    if (res) console.error("Razorpay order failed", res.status, (await res.text()).slice(0, 300));
    return NextResponse.json(
      { error: "Could not start the payment. Please try again in a moment." },
      { status: 502 },
    );
  }
  const order = (await res.json()) as { id: string; amount: number; currency: string };

  return NextResponse.json({
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    keyId, // the key ID is public by design; the secret never leaves the server
  });
}
