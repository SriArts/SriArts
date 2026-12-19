import Image from "next/image";
import Link from "next/link";
import Carousel3D from "@/components/Carousel3D";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS, SALE, SITE, STUDIO_IMAGE, getProduct } from "@/lib/products";

export default function HomePage() {
  const featured = ["ram-lalla", "durga-mural", "sunflare-mirror", "lord-ganesha", "peacock-royalty", "dream-mosaic-mirror"]
    .map((s) => getProduct(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="pill">
            <i /> {SALE.active ? `${SALE.title} · ${SALE.percent}% off` : "Handcrafted · Made to order · India"}
          </span>
          <h1>
            Art that carries <em className="accent">devotion</em> home.
          </h1>
          <p className="lede">
            Sculptures, murals and mirrors shaped by hand, inspired by India’s sacred and folk
            traditions. Celebrating heritage, devotion and the feeling of home.
          </p>
          <div className="hero-cta">
            <Link href="/gallery" className="btn btn-primary">Explore the gallery →</Link>
            <Link href="/contact?subject=Custom%20Order" className="btn btn-ghost">Request a custom piece</Link>
          </div>
        </div>
        <Carousel3D items={PRODUCTS} />
      </section>

      <div className="strip">
        <div className="container">
          <ul>
            <li>Handcrafted with love</li>
            <li>Made to order</li>
            <li>Free shipping across India</li>
            <li>Secure payments by Razorpay</li>
          </ul>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="head">
            <div>
              <span className="eyebrow">Collections</span>
              <h2 className="h2">Find the piece that <em className="accent">speaks</em> to you</h2>
            </div>
            <Link href="/collections" className="btn btn-ghost">All collections</Link>
          </div>
          <div className="tiles">
            {CATEGORIES.map((c) => {
              const cover = getProduct(c.cover);
              return (
                <Link key={c.id} href={`/gallery?category=${c.id}`} className="tile">
                  {cover ? <Image src={cover.image} alt={c.name} fill sizes="(max-width: 520px) 100vw, 280px" /> : null}
                  <div className="txt">
                    <h3>{c.name}</h3>
                    <p>{c.blurb}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff", borderBlock: "1px solid var(--line)" }}>
        <div className="container">
          <div className="head">
            <div>
              <span className="eyebrow">Featured artworks</span>
              <h2 className="h2">Pieces with a story</h2>
            </div>
            <Link href="/gallery" className="btn btn-ghost">View all {PRODUCTS.length} artworks</Link>
          </div>
          <div className="grid">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="frame wm">
            <Image src={STUDIO_IMAGE} alt="An artist shaping a Hanuman artwork by hand in the SriArts studio" fill sizes="(max-width: 860px) 100vw, 520px" />
          </div>
          <div>
            <span className="eyebrow">Heritage &amp; craftsmanship</span>
            <h2 className="h2" style={{ margin: "10px 0 16px" }}>
              Made by hand, <em className="accent">never rushed</em>
            </h2>
            <p className="lede">
              SriArts draws inspiration from centuries of Indian artistic traditions, where
              devotion, symbolism and craftsmanship come together to create works that carry
              meaning beyond decoration.
            </p>
            <div className="quote">
              <p>Art is not just something we create. It’s something we share.</p>
              <small>The SriArts philosophy</small>
            </div>
            <div style={{ marginTop: 26 }}>
              <Link href="/heritage" className="btn btn-red">Our heritage →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="band">
            <span className="eyebrow">Until we connect</span>
            <h2>Every beautiful idea begins with a conversation.</h2>
            <div className="hero-cta" style={{ marginTop: 0 }}>
              <Link href="/contact" className="btn btn-white">Get in touch</Link>
              <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn" style={{ border: "1.5px solid rgba(255,255,255,.6)", color: "#fff" }}>
                Follow our journey
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
