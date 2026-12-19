import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CATEGORIES, PRODUCTS, getProduct } from "@/lib/products";

export const metadata: Metadata = {
  title: "Collections",
  description: "Sacred Forms, Crafted Spaces, Heritage Expressions and Contemporary Canvas Art by SriArts.",
};

export default function CollectionsPage() {
  return (
    <div className="container">
      <header className="page-head">
        <span className="eyebrow">Collections</span>
        <h1>
          Four ways to bring <em className="accent">heritage</em> home
        </h1>
      </header>
      <div className="tiles" style={{ paddingBottom: 90 }}>
        {CATEGORIES.map((c) => {
          const cover = getProduct(c.cover);
          const count = PRODUCTS.filter((p) => p.category === c.id).length;
          return (
            <Link key={c.id} href={`/gallery?category=${c.id}`} className="tile">
              {cover ? <Image src={cover.image} alt={c.name} fill sizes="(max-width: 520px) 100vw, 280px" /> : null}
              <div className="txt">
                <h3>{c.name}</h3>
                <p>
                  {c.blurb} · {count} {count === 1 ? "artwork" : "artworks"}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
