import type { Metadata } from "next";
import GalleryClient from "@/components/GalleryClient";
import { STAGED_NOTE } from "@/lib/products";
import { getShop } from "@/lib/shop-server";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Handmade Indian Art Gallery",
  description:
    "See every SriArts piece with prices: handmade devotional wall art, relief murals, decorative mirrors, clocks and hangings. Free shipping across India.",
  path: "/gallery",
});

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const { CATEGORIES } = await getShop();
  const initial = CATEGORIES.find((c) => c.id === category)?.id;

  return (
    <div className="container">
      <header className="page-head rv">
        <span className="eyebrow">The gallery</span>
        <h1>
          The <em className="accent">gallery</em>
        </h1>
        <p className="lede">
          Handcrafted artworks inspired by Indian heritage, spirituality and culture. Each one is
          made to order, and shipping is free across India.
        </p>
      </header>
      <GalleryClient initialCategory={initial} />
      <p className="staged-note">{STAGED_NOTE}</p>
    </div>
  );
}
