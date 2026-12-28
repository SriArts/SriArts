"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { inr, type Product } from "@/lib/products";
import { useShop } from "@/lib/shop-context";

export default function ProductCard({
  product,
  priority = false,
  index = 0,
}: {
  product: Product;
  priority?: boolean;
  index?: number;
}) {
  const { SALE, currentPrice, getCategory } = useShop();
  const now = currentPrice(product);
  return (
    <Link href={`/product/${product.slug}`} className="pc rv" style={{ "--i": index % 4 } as CSSProperties}>
      <div className="pc-img wm">
        <Image
          src={product.image}
          alt={product.alts[0]}
          fill
          quality={90}
          sizes="(max-width: 440px) 100vw, (max-width: 760px) 50vw, (max-width: 1100px) 33vw, 300px"
          priority={priority}
        />
        <div className="pc-tags">
          <span className={`tag ${product.madeToOrder || product.soldOut ? "" : "tag-ok"}`}>
            {product.soldOut ? "Sold out" : product.madeToOrder ? "Made to order" : "Available"}
          </span>
          {SALE.active ? <span className="tag tag-sale">{SALE.percent}% off</span> : null}
        </div>
      </div>
      <div className="pc-meta">
        <div>
          <span className="cat">{getCategory(product.category).name}</span>
          <h3>{product.name}</h3>
        </div>
        <div className="pc-price">
          <span className="price">{inr(now)}</span>
          {SALE.active ? <span className="was">{inr(product.price)}</span> : null}
        </div>
      </div>
      <span className="pc-more">View artwork</span>
    </Link>
  );
}
