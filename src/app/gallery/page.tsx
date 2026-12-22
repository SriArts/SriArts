import type { Metadata } from "next";
import GalleryClient from "@/components/GalleryClient";
import { CATEGORIES, STAGED_NOTE, type CategoryId } from "@/lib/products";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore handcrafted artworks inspired by Indian heritage, spirituality, culture and timeless craftsmanship.",
};

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const initial = CATEGORIES.find((c) => c.id === category)?.id as CategoryId | undefined;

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
