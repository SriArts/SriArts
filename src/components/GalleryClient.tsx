"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS, type CategoryId } from "@/lib/products";

export default function GalleryClient({ initialCategory }: { initialCategory?: CategoryId }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">(initialCategory ?? "all");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (!q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)),
    );
  }, [query, cat]);

  return (
    <>
      <div className="filters">
        <input
          className="search"
          type="search"
          placeholder="Search artworks…"
          aria-label="Search artworks"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="chip" aria-pressed={cat === "all"} onClick={() => setCat("all")}>
          All
        </button>
        {CATEGORIES.map((c) => (
          <button key={c.id} className="chip" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
            {c.name}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="empty">No artwork matches that search yet. Try another word, or ask us for a custom piece.</p>
      ) : (
        <div className="grid">
          {shown.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i < 3} />
          ))}
        </div>
      )}
    </>
  );
}
