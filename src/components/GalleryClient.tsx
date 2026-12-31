"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import type { CategoryId } from "@/lib/products";
import { useShop } from "@/lib/shop-context";

export default function GalleryClient({ initialCategory }: { initialCategory?: CategoryId }) {
  const { CATEGORIES, PRODUCTS } = useShop();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">(initialCategory ?? "all");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (!q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)),
    );
  }, [query, cat, PRODUCTS]);

  return (
    <>
      <div className="gtools">
        <div className="tabs" role="group" aria-label="Filter by collection">
          <button className="tab" aria-pressed={cat === "all"} onClick={() => setCat("all")}>
            All ({PRODUCTS.length})
          </button>
          {CATEGORIES.map((c) => (
            <button key={c.id} className="tab" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
              {c.name}
            </button>
          ))}
        </div>
        <input
          className="search"
          type="search"
          placeholder="Search artworks"
          aria-label="Search artworks"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <h2 className="sr-only">Artworks</h2>
      <div className="pgrid">
        {shown.length === 0 ? (
          <p className="empty">Nothing matches that search yet. Try another word, or ask us for a custom piece.</p>
        ) : (
          shown.map((p, i) => <ProductCard key={p.slug} product={p} priority={i < 4} index={i} />)
        )}
      </div>
    </>
  );
}
