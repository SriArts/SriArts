import type { Metadata } from "next";
import Link from "next/link";
import { cleanOrderId } from "@/lib/orders";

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
  return (
    <div className="container">
      <div className="center-card">
        <span className="pill"><i /> Payment received</span>
        <h1>
          Thank you for being part of the <em className="accent">SriArts story.</em>
        </h1>
        <p className="lede" style={{ margin: "0 auto" }}>
          Your order is confirmed. Every piece is handcrafted, so we will email you soon with the
          delivery timeline. Shipping across India is on us.
        </p>
        {order ? <p className="note">Order reference: {order}. Save the tracking page to check on your order.</p> : null}
        <div className="hero-cta">
          {order ? <Link href={`/track/${order}`} className="btn btn-red">Track your order →</Link> : null}
          <Link href="/gallery" className="btn btn-primary">Keep exploring →</Link>
          <Link href="/contact" className="btn btn-ghost">Contact SriArts</Link>
        </div>
      </div>
    </div>
  );
}
