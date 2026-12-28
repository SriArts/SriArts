import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { getShop } from "@/lib/shop-server";

const COLOURS: { bg: string; fg: string }[] = [
  { bg: "var(--red)", fg: "#fff" },
  { bg: "var(--orange)", fg: "#fff" },
  { bg: "var(--marigold)", fg: "var(--maroon)" },
  { bg: "var(--maroon)", fg: "#fff" },
];

export default async function CollectionBands() {
  const { CATEGORIES, PRODUCTS, getProduct } = await getShop();
  return (
    <div className="cbs">
      {CATEGORIES.map((c, i) => {
        const cover = getProduct(c.cover) ?? PRODUCTS.find((p) => p.category === c.id);
        const n = PRODUCTS.filter((p) => p.category === c.id).length;
        const col = COLOURS[i % COLOURS.length];
        return (
          <Link
            key={c.id}
            href={`/collections/${c.id}`}
            className="cb rv"
            style={{ "--bg": col.bg, "--fg": col.fg } as CSSProperties}
          >
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3>{c.name}</h3>
              <p>{c.blurb}</p>
            </div>
            <span className="cnt">
              {n} {n === 1 ? "artwork" : "artworks"} →
            </span>
            <div className="cb-img">
              {cover ? <Image src={cover.image} alt={cover.alts[0]} fill quality={90} sizes="220px" /> : null}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
