import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { STUDIO_IMAGE } from "@/lib/products";
import { getShop } from "@/lib/shop-server";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Indian Heritage & Craftsmanship",
  description:
    "How SriArts draws on Indian temple sculpture and folk traditions to make devotional art by hand, with meaning beyond decoration.",
  path: "/heritage",
});

export default async function HeritagePage() {
  const sun = (await getShop()).getProduct("sunflare-mirror");

  return (
    <>
      <div className="container">
        <header className="page-head rv" style={{ marginBottom: 0, borderBottom: 0 }}>
          <span className="eyebrow">Our story</span>
          <h1>
            Heritage &amp; <em className="accent">craft</em>
          </h1>
        </header>
      </div>

      <div className="container her">
        <aside>
          <span className="cat">Rooted in tradition</span>
          <p className="lede" style={{ marginTop: 12 }}>
            Devotion, symbolism and craftsmanship, made by hand in India.
          </p>
        </aside>
        <div className="her-body">
          <p>
            SriArts draws inspiration from centuries of Indian artistic traditions, where devotion,
            symbolism and craftsmanship come together to create works that carry meaning beyond
            decoration.
          </p>

          <div className="her-imgs">
            <div className="pdp-img wm">
              <Image src={STUDIO_IMAGE} alt="Shaping a Hanuman artwork by hand" fill priority quality={90} sizes="(max-width: 860px) 50vw, 380px" />
            </div>
            {sun ? (
              <div className="pdp-img wm">
                <Image src={sun.image} alt={sun.name} fill quality={90} sizes="(max-width: 860px) 50vw, 380px" />
              </div>
            ) : null}
          </div>

          <h2>Rooted in tradition</h2>
          <p>
            From sacred temple sculpture to vibrant folk traditions, Indian art has always been a
            medium of storytelling. Every motif, colour and pattern in a SriArts piece is chosen to
            carry that story forward, from the devotion of Ayodhya to the playful colours of folk
            hangings.
          </p>

          <h2>Beyond decoration</h2>
          <p>
            Each artwork is designed to evoke emotion, memory and connection. Rather than creating
            objects alone, SriArts creates pieces that find a place in a home, a prayer corner or a
            celebration, and become part of the family’s own story.
          </p>

          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 40 }}>
            <Link href="/gallery" className="btn btn-primary">Explore the gallery →</Link>
            <Link href="/contact?subject=Custom%20Order" className="btn btn-ghost">Commission a piece</Link>
          </div>
        </div>
      </div>

      <section className="studio" style={{ borderBottom: 0 }}>
        <div className="studio-txt" style={{ gridColumn: "1 / -1", alignItems: "center", textAlign: "center" }}>
          <blockquote>Art is not just something we create. It’s something we share.</blockquote>
          <p style={{ marginInline: "auto" }}>The SriArts philosophy</p>
        </div>
      </section>
    </>
  );
}
