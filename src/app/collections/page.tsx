import type { Metadata } from "next";
import CollectionBands from "@/components/CollectionBands";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Indian Art Collections",
  description:
    "Browse handmade Indian art by collection: devotional sculptures and wall art, decorative mirrors and clocks, and folk murals and hangings.",
  path: "/collections",
});

export default function CollectionsPage() {
  return (
    <>
      <div className="container">
        <header className="page-head rv" style={{ marginBottom: 0, borderBottom: 0 }}>
          <span className="eyebrow">Collections</span>
          <h1>
            Three ways to <em className="accent">begin</em>
          </h1>
        </header>
      </div>
      <CollectionBands />
    </>
  );
}
