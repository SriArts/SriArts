"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { inr, type Product } from "@/lib/products";
import { useShop } from "@/lib/shop-context";

// An "index" of artworks: hover (or focus) a row to preview the piece.
export default function IndexList({ items }: { items: Product[] }) {
  const { currentPrice, getCategory } = useShop();
  const [active, setActive] = useState(0);
  const cur = items[active];

  return (
    <div className="idx">
      <ol className="idx-list">
        {items.map((p, i) => (
          <li key={p.slug}>
            <Link
              href={`/product/${p.slug}`}
              className="idx-row"
              data-active={i === active}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <span className="t">{p.name}</span>
              <span className="c">{getCategory(p.category).name}</span>
              <span className="p">{p.soldOut ? "Sold out" : inr(currentPrice(p))}</span>
              <span className="a" aria-hidden="true">↗</span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="idx-prev" aria-hidden="true">
        <div className="idx-frame wm">
          <Image key={cur.slug} src={cur.image} alt="" fill quality={90} sizes="480px" />
        </div>
      </div>
    </div>
  );
}
