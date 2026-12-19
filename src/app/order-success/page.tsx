import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false },
};

export default async function OrderSuccess({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;
  return (
    <div className="container">
      <div className="panel" style={{ textAlign: "center", margin: "150px auto 90px", maxWidth: 720 }}>
        <span className="pill"><i /> Payment received</span>
        <h1 style={{ fontSize: "clamp(38px,6vw,64px)", margin: "20px 0 14px" }}>
          Thank you for being part of the <em className="accent">SriArts story.</em>
        </h1>
        <p className="lede" style={{ margin: "0 auto" }}>
          Your order is confirmed. Every piece is handcrafted, so we will email you soon with the
          delivery timeline. Shipping across India is on us.
        </p>
        {order ? <p className="note">Order reference: {order}</p> : null}
        <div className="hero-cta">
          <Link href="/gallery" className="btn btn-primary">Keep exploring →</Link>
          <Link href="/contact" className="btn btn-ghost">Contact SriArts</Link>
        </div>
      </div>
    </div>
  );
}
