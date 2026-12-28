import type { Metadata } from "next";
import Link from "next/link";
import { cleanOrderId, indiaDate, notesOf, refundedAmount, stageOf } from "@/lib/orders";
import { getOrder } from "@/lib/razorpay";

export const metadata: Metadata = {
  title: "Your order",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};
export const dynamic = "force-dynamic";

function Message({ title, text }: { title: string; text: string }) {
  return (
    <div className="container">
      <div className="track">
        <h1>{title}</h1>
        <p className="lede">{text}</p>
        <div className="hero-cta">
          <Link href="/track" className="btn btn-primary">Try another order ID →</Link>
          <Link href="/contact" className="btn btn-ghost">Contact SriArts</Link>
        </div>
      </div>
    </div>
  );
}

// Anyone with the link can open this page. Never show the customer's name, phone, email, address
// or payment details here.
export default async function TrackOrder({ params }: { params: Promise<{ orderId: string }> }) {
  const id = cleanOrderId((await params).orderId);
  let found: Awaited<ReturnType<typeof getOrder>> = null;
  try {
    found = id ? await getOrder(id) : null;
  } catch (err) {
    console.error("Tracking failed", err);
    return <Message title="Please try again" text="We could not load your order just now. Please try again in a few minutes." />;
  }
  if (!found) return <Message title="Order not found" text="Please check the order ID. Capital and small letters matter." />;

  const { order, payments } = found;
  const n = notesOf(order);
  const stage = stageOf(order, payments);
  if (stage === "unpaid") {
    return <Message title="Payment not received" text="We have not received a payment for this order. If money was deducted, please contact us." />;
  }
  if (stage === "refunded") {
    return <Message title="Order refunded" text="This order was cancelled and refunded." />;
  }

  const shipped = stage !== "to-ship";
  const paidAt = payments.find((p) => p.status === "captured" || p.status === "refunded")?.created_at ?? order.created_at;
  const steps = [
    { label: "Confirmed", done: true, date: indiaDate(paidAt), text: shipped ? "" : "Payment received. Your piece is being prepared." },
    { label: "Shipped", done: shipped, date: shipped ? indiaDate(n.shipped_at) : "", text: stage === "delivered" ? "" : shipped ? "Your order is on its way." : "We will add the courier details here." },
    { label: "Delivered", done: stage === "delivered", date: stage === "delivered" ? indiaDate(n.delivered_at) : "", text: "" },
  ];

  return (
    <div className="container">
      <div className="track">
        <h1>
          {stage === "delivered" ? "Delivered" : shipped ? "On its way" : "Order confirmed"}
        </h1>
        <p className="note track-id">Order ID: {order.id}</p>
        <div className="panel">
          <ol className="track-steps">
            {steps.map((s) => (
              <li key={s.label} data-done={s.done}>
                <b>{s.label}</b>
                {s.date ? <span>{s.date}</span> : <span className="sr-only">Not yet</span>}
                {s.text ? <p>{s.text}</p> : null}
              </li>
            ))}
          </ol>
          <dl className="track-info">
            <div><dt>Items</dt><dd>{n.items}</dd></div>
            {shipped && n.courier ? <div><dt>Courier</dt><dd>{n.courier}</dd></div> : null}
            {shipped && n.tracking_no ? <div><dt>Tracking number</dt><dd>{n.tracking_no}</dd></div> : null}
          </dl>
          {shipped && n.tracking_url ? (
            <a className="btn btn-red btn-block" href={n.tracking_url} target="_blank" rel="noopener noreferrer">Track with {n.courier} →</a>
          ) : null}
        </div>
        {refundedAmount(payments) > 0 ? <p className="note">Part of this order has been refunded.</p> : null}
        <p className="note">Questions about your order? <Link href="/contact"><u>Contact SriArts</u></Link></p>
      </div>
    </div>
  );
}
