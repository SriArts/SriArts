import Link from "next/link";
import { getShop } from "@/lib/shop-server";

export default async function Footer() {
  const { CATEGORIES, email, instagram } = await getShop();
  return (
    <footer className="footer">
      <div className="container">
        <div className="foot-grid">
          <p className="foot-note">
            Handmade heritage art from India. Every piece is crafted to order, with love, always.
          </p>
          <div>
            <h2>Explore</h2>
            <Link href="/gallery">Gallery</Link>
            <Link href="/collections">Collections</Link>
            {CATEGORIES.map((c) => (
              <Link key={c.id} href={`/collections/${c.id}`}>{c.name}</Link>
            ))}
            <Link href="/heritage">Heritage</Link>
            <Link href="/cart">Cart</Link>
            <Link href="/track">Track your order</Link>
          </div>
          <div>
            <h2>Policies</h2>
            <Link href="/shipping-policy">Shipping</Link>
            <Link href="/refund-policy">Refunds &amp; cancellations</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
          </div>
          <div>
            <h2>Say hello</h2>
            <a href={`mailto:${email}`}>{email}</a>
            <a href={instagram.url} target="_blank" rel="noopener noreferrer">
              Instagram @{instagram.handle}
            </a>
            <Link href="/contact?subject=Custom%20Order#custom">Custom orders</Link>
          </div>
        </div>
        <div className="fine">
          <span>© {new Date().getFullYear()} SriArts. All artworks are handmade and may vary slightly.</span>
          <span>Free shipping across India · Payments by Razorpay</span>
        </div>
        <div className="foot-word" aria-hidden="true">SriArts</div>
      </div>
    </footer>
  );
}
