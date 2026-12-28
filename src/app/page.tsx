import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import Carousel3D from "@/components/Carousel3D";
import CollectionBands from "@/components/CollectionBands";
import IndexList from "@/components/IndexList";
import JsonLd from "@/components/JsonLd";
import { STUDIO_IMAGE } from "@/lib/products";
import { siteJsonLd } from "@/lib/seo";
import { getShop } from "@/lib/shop-server";

// The home title and description are the site defaults in layout.tsx.
export const metadata: Metadata = { alternates: { canonical: "/" } };

async function Inline({ slug }: { slug: string }) {
  const p = (await getShop()).getProduct(slug);
  if (!p) return null;
  return (
    <span className="inl" aria-hidden="true">
      <Image src={p.image} alt="" fill quality={75} sizes="200px" />
    </span>
  );
}

export default async function HomePage() {
  const shop = await getShop();
  const { PRODUCTS, SALE } = shop;
  return (
    <>
      <JsonLd data={siteJsonLd(shop)} />
      {/* 1. Stage: giant wordmark, the 3D carousel, headline + calls to action */}
      <section className="hero">
        <div className="hero-word" aria-hidden="true">SRIARTS</div>
        <div className="container hero-top">
          <span>{SALE.active ? `${SALE.title} · ${SALE.percent}% off` : "Handmade heritage art · India"}</span>
          <span>{PRODUCTS.length} artworks · Free shipping</span>
        </div>

        <Carousel3D items={PRODUCTS} />

        <div className="container hero-foot">
          <h1>
            Art that carries <em>devotion</em> home.
          </h1>
          <div>
            <p>
              Sculptures, murals and mirrors shaped by hand, inspired by India’s sacred and folk
              traditions.
            </p>
            <div className="hero-cta">
              <Link href="/gallery" className="btn btn-white">Explore the gallery →</Link>
              <Link href="/contact?subject=Custom%20Order" className="btn btn-outline-white">Custom order</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Statement */}
      <section className="statement">
        <div className="container">
          <p className="rv">
            We make <em>devotional</em> art by hand<Inline slug="ram-lalla" /> sculptures, murals
            and mirrors<Inline slug="sunflare-mirror" /> shaped slowly, finished with care
            <Inline slug="lord-ganesha" /> and sent <em>free</em> across India.
          </p>
        </div>
      </section>

      {/* 3. Index of every artwork */}
      <section className="section bg-blush" style={{ borderBlock: "2px solid var(--maroon)" }}>
        <div className="container">
          <div className="shead rv">
            <div>
              <span className="eyebrow">The index</span>
              <h2 className="h2">Every piece, <em className="accent">one list</em></h2>
            </div>
            <Link href="/gallery" className="btn btn-ghost">Open the gallery</Link>
          </div>
          <IndexList items={PRODUCTS} />
        </div>
      </section>

      {/* 4. Collections as colour bands */}
      <CollectionBands />

      {/* 5. Process */}
      <section className="section">
        <div className="container">
          <div className="shead rv">
            <div>
              <span className="eyebrow">How it works</span>
              <h2 className="h2">Hand to <em className="accent">home</em></h2>
            </div>
          </div>
          <div className="proc">
            <div className="pstep rv" style={{ "--i": 0 } as CSSProperties}>
              <div className="n">01</div>
              <h3>Choose</h3>
              <p>Pick a piece from the gallery, or tell us what you imagine and we will craft a custom version.</p>
            </div>
            <div className="pstep rv" style={{ "--i": 1 } as CSSProperties}>
              <div className="n">02</div>
              <h3>Pay securely</h3>
              <p>UPI, cards or netbanking through Razorpay. Your payment details never touch our site.</p>
            </div>
            <div className="pstep rv" style={{ "--i": 2 } as CSSProperties}>
              <div className="n">03</div>
              <h3>Made &amp; delivered</h3>
              <p>Crafted to order and shipped free across India. We confirm the timing with you personally.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Studio */}
      <section className="studio">
        <div className="studio-img wm">
          <Image src={STUDIO_IMAGE} alt="An artist shaping a Hanuman artwork by hand" fill quality={90} sizes="(max-width: 860px) 100vw, 50vw" />
          <span className="stk">Made by hand</span>
        </div>
        <div className="studio-txt">
          <span className="eyebrow" style={{ alignSelf: "flex-start" }}>The studio</span>
          <blockquote>Art is not just something we create. It’s something we share.</blockquote>
          <p>
            SriArts draws on centuries of Indian artistic tradition, where devotion, symbolism and
            craftsmanship come together to carry meaning beyond decoration.
          </p>
          <div>
            <Link href="/heritage" className="btn btn-white">Our heritage →</Link>
          </div>
        </div>
      </section>

      {/* 7. Big link */}
      <div className="container">
        <Link href="/contact" className="mega rv">
          <small>Every beautiful idea begins with a conversation</small>
          <span>Let’s talk ↗</span>
        </Link>
      </div>
    </>
  );
}
