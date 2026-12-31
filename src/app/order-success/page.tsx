import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { cleanOrderId } from "@/lib/orders";
import { getOrder } from "@/lib/razorpay";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false },
};

export default async function OrderSuccess({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const order = cleanOrderId((await searchParams).order);
  if (!order) redirect("/track");
  // Razorpay can take a moment to mark an order as paid, so an unpaid order here is "being confirmed".
  const found = await getOrder(order).catch((err) => {
    console.error("Could not check the order", err);
    return undefined;
  });
  if (found === null) redirect("/track");
  const paid = found?.order.status === "paid";
  return (
    <div className="container">
      <div className="center-card">
        <span className="pill"><i /> {paid ? "Payment received" : "Confirming your payment"}</span>
        <h1>
          Thank you for being part of the <em className="accent">SriArts story.</em>
        </h1>
        <p className="lede" style={{ margin: "0 auto" }}>
          {paid
            ? "Your order is confirmed. Every piece is handcrafted, so we will contact you soon with the delivery timeline. Shipping across India is on us."
            : "We are confirming your payment with Razorpay. This can take a few minutes, so please do not pay again. Your tracking page will show when it is confirmed."}
        </p>
        <p className="note">Order reference: {order}. Save the tracking page to check on your order.</p>
        <div className="hero-cta">
          <Link href={`/track/${order}`} className="btn btn-red">Track your order →</Link>
          <Link href="/gallery" className="btn btn-primary">Keep exploring →</Link>
          <Link href="/contact" className="btn btn-ghost">Contact SriArts</Link>
        </div>
      </div>
    </div>
  );
}
