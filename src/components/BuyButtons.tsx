"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";

export default function BuyButtons({ slug }: { slug: string }) {
  const { add } = useCart();
  const router = useRouter();
  const [added, setAdded] = useState(false);

  return (
    <>
      <div className="buy-actions">
        <button
          type="button"
          className={`btn btn-primary${added ? " added" : ""}`}
          onClick={() => {
            add(slug);
            setAdded(true);
            window.setTimeout(() => setAdded(false), 2200);
          }}
        >
          {added ? "✓ Added to cart" : "Add to cart"}
        </button>
        <button
          type="button"
          className="btn btn-red"
          onClick={() => {
            add(slug);
            router.push("/checkout");
          }}
        >
          Buy now →
        </button>
      </div>
      <p className="note">
        <Link href="/cart" style={{ textDecoration: "underline" }}>View shopping cart →</Link>
      </p>
    </>
  );
}
