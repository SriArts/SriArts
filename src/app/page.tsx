import Image from "next/image";
import Link from "next/link";
import Carousel3D from "@/components/Carousel3D";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS, SALE, SITE, STUDIO_IMAGE, getProduct } from "@/lib/products";

const MARQUEE = [
  "Handcrafted with love",
  "Made to order",
  "Free shipping across India",
  "Heritage you can hold",
  "Secure payments by Razorpay",
  "Art with a story",
];

export default function HomePage() {
  const featured = ["ram-lalla", "durga-mural", "sunflare-mirror", "lord-ganesha", "peacock-royalty", "dream-mosaic-mirror"]
    .map((s) => getProduct(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="pill">
            <i /> {SALE.active ? `${SALE.title} · ${SALE.percent}% off` : "Handmade in India · Shipped free"}
          </span>
          <h1>
            Art that carries <em>devotion</em> home.
          </h1>
          <p className="lede">
            Sculptures, murals and mirrors shaped by hand, inspired by India’s sacred and folk
            traditions. Celebrating heritage, devotion and the feeling of home.
          </p>
          <div className="hero-cta">
            <Link href="/gallery" className="btn btn-white">Explore the gallery →</Link>
            <Link href="/contact?subject=Custom%20Order" className="btn btn-outline-white">Request a custom piece</Link>
          </div>
        </div>
        <Carousel3D items={PRODUCTS} />
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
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
                  {cover ? (
                    <Image src={cover.image} alt={c.name} fill quality={90} sizes="(max-width: 520px) 100vw, 320px" />
                  ) : null}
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

      <section className="section bg-blush">
        <div className="container">
          <div className="head">
            <div>
              <span className="eyebrow">Featured artworks</span>
              <h2 className="h2">Pieces with a <em className="accent">story</em></h2>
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
        <div className="container">
          <div className="head">
            <div>
              <span className="eyebrow">How it works</span>
              <h2 className="h2">From our hands to <em className="accent">your home</em></h2>
            </div>
          </div>
          <div className="steps">
            <div className="step">
              <h3>Choose your piece</h3>
              <p>Browse the gallery, or tell us what you imagine and we will craft a custom version.</p>
            </div>
            <div className="step">
              <h3>Pay securely</h3>
              <p>Checkout with UPI, cards or netbanking through Razorpay. Your details stay private.</p>
            </div>
            <div className="step">
              <h3>Handmade, delivered free</h3>
              <p>Every artwork is made to order and shipped free across India. We confirm timing with you personally.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-blush">
        <div className="container split">
          <div className="frame wm">
            <Image
              src={STUDIO_IMAGE}
              alt="An artist shaping a Hanuman artwork by hand in the SriArts studio"
              fill
              quality={90}
              sizes="(max-width: 860px) 100vw, 560px"
            />
          </div>
          <div>
            <span className="eyebrow">Heritage &amp; craftsmanship</span>
            <h2 className="h2" style={{ margin: "14px 0 18px" }}>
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
            <div style={{ marginTop: 28 }}>
              <Link href="/heritage" className="btn btn-red">Our heritage →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="band">
            <span className="eyebrow">Until we connect</span>
            <h2>Every beautiful idea begins with a conversation.</h2>
            <div className="hero-cta" style={{ marginTop: 0 }}>
              <Link href="/contact" className="btn btn-white">Get in touch</Link>
              <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-white">
                Follow our journey
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
