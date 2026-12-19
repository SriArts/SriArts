import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getProduct } from "@/lib/products";

export const metadata: Metadata = {
  title: "Heritage & Craftsmanship",
  description:
    "SriArts draws inspiration from centuries of Indian artistic traditions, where devotion, symbolism and craftsmanship come together.",
};

export default function HeritagePage() {
  const mirror = getProduct("tribal-heritage-mirror");
  const hero = getProduct("sunflare-mirror");

  return (
    <div className="container">
      <header className="page-head">
        <span className="eyebrow">Our story</span>
        <h1>
          Heritage &amp; <em className="accent">Craftsmanship</em>
        </h1>
        <p className="lede" style={{ marginTop: 14 }}>
          SriArts draws inspiration from centuries of Indian artistic traditions, where devotion,
          symbolism and craftsmanship come together to create works that carry meaning beyond
          decoration.
        </p>
      </header>

      {hero || mirror ? (
        <div className="wide-img wm">
          <Image
            src={(hero ?? mirror)!.image}
            alt="A handcrafted SriArts mirror on a warm wall"
            fill
            sizes="(max-width: 1180px) 100vw, 1140px"
            style={{ objectPosition: "center 55%" }}
          />
        </div>
      ) : null}

      <div className="two-col prose">
        <div>
          <h2>Rooted in tradition</h2>
          <p>
            From sacred temple sculpture to vibrant folk traditions, Indian art has always been a
            medium of storytelling. Every motif, colour and pattern in a SriArts piece is chosen to
            carry that story forward, from the devotion of Ayodhya to the playful colours of folk
            hangings.
          </p>
        </div>
        <div>
          <h2>Beyond decoration</h2>
          <p>
            Each artwork is designed to evoke emotion, memory and connection. Rather than creating
            objects alone, SriArts creates pieces that find a place in a home, a prayer corner or a
            celebration, and become part of the family’s own story.
          </p>
        </div>
      </div>

      <div className="quote" style={{ margin: "56px 0 30px" }}>
        <p>Art is not just something we create. It’s something we share.</p>
        <small>The SriArts philosophy</small>
      </div>

      <div style={{ padding: "30px 0 90px", display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Link href="/gallery" className="btn btn-primary">Explore the gallery →</Link>
        <Link href="/contact?subject=Custom%20Order" className="btn btn-ghost">Commission a piece</Link>
      </div>
    </div>
  );
}
