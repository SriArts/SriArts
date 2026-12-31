import type { Metadata } from "next";
import CollectionBands from "@/components/CollectionBands";
import { getShop } from "@/lib/shop-server";
import { pageMeta } from "@/lib/seo";

const WAYS: Record<number, string> = { 1: "One way", 2: "Two ways", 3: "Three ways", 4: "Four ways" };

export const metadata: Metadata = pageMeta({
  title: "Indian Art Collections",
  description:
    "Browse handmade Indian art by collection: devotional sculptures and wall art, decorative mirrors and clocks, and folk murals and hangings.",
  path: "/collections",
});

export default async function CollectionsPage() {
  const { CATEGORIES } = await getShop();
  return (
    <>
      <div className="container">
        <header className="page-head rv" style={{ marginBottom: 0, borderBottom: 0 }}>
          <span className="eyebrow">Collections</span>
          <h1>
            {WAYS[CATEGORIES.length] ?? "Many ways"} to <em className="accent">begin</em>
          </h1>
        </header>
      </div>
      <CollectionBands />
    </>
  );
}
