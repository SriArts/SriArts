"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";

export default function BuyButtons({ slug }: { slug: string }) {
  const { add, remove, lines, ready } = useCart();
  const router = useRouter();
  const inCart = ready && lines.some((l) => l.slug === slug);

  return (
    <>
      <div className="buy-actions">
        <button
          type="button"
          className={`btn btn-primary${inCart ? " added" : ""}`}
          onClick={() => (inCart ? remove(slug) : add(slug))}
        >
          {inCart ? "✓ Added · Remove" : "Add to cart"}
        </button>
        <button
          type="button"
          className="btn btn-red"
          onClick={() => {
            if (!inCart) add(slug);
            router.push("/checkout");
          }}
        >
          Buy now →
        </button>
      </div>
      <p className="note">
        <Link href="/cart" style={{ textDecoration: "underline", display: "inline-block", padding: "10px 0" }}>View shopping cart →</Link>
      </p>
    </>
  );
}
