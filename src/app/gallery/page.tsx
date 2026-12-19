import type { Metadata } from "next";
import GalleryClient from "@/components/GalleryClient";
import { CATEGORIES, type CategoryId } from "@/lib/products";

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
      <header className="page-head">
        <span className="eyebrow">The gallery</span>
        <h1>
          Discover. Feel. <em className="accent">Experience.</em>
        </h1>
        <p className="lede" style={{ marginTop: 14 }}>
          Explore handcrafted artworks inspired by Indian heritage, spirituality, culture, and
          timeless craftsmanship.
        </p>
      </header>
      <div style={{ paddingBottom: 80 }}>
        <GalleryClient initialCategory={initial} />
      </div>
    </div>
  );
}
