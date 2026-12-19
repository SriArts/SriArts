import Link from "next/link";
import { SITE } from "@/lib/products";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand">
              <b>SriArts</b>
              <small>Handmade Heritage</small>
            </div>
            <p style={{ marginTop: 14, maxWidth: "38ch", color: "#e7cdb9" }}>
              Celebrating heritage, devotion and the feeling of home. Every piece is handcrafted
              with love, always.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <Link href="/gallery">Gallery</Link>
            <Link href="/collections">Collections</Link>
            <Link href="/heritage">Heritage</Link>
            <Link href="/cart">Cart</Link>
          </div>
          <div>
            <h4>Say hello</h4>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
              Instagram @{SITE.instagramHandle}
            </a>
            <Link href="/contact">Custom orders &amp; enquiries</Link>
          </div>
        </div>
        <div className="fine">
          <span>© {new Date().getFullYear()} SriArts. All artworks are handmade and may vary slightly.</span>
          <span>Free shipping across India · Secure payments by Razorpay</span>
        </div>
      </div>
    </footer>
  );
}
