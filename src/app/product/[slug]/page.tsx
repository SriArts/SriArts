import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BuyButtons from "@/components/BuyButtons";
import ProductCard from "@/components/ProductCard";
import {
  PRODUCTS,
  SALE,
  SITE,
  currentPrice,
  getCategory,
  getProduct,
  inr,
} from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.description,
    openGraph: { title: `${p.name} | SriArts`, description: p.description, images: [p.image] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const cat = getCategory(p.category);
  const now = currentPrice(p);
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 3);
  const more = related.length
    ? related
    : PRODUCTS.filter((x) => x.slug !== p.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: `${SITE.url}${p.image}`,
    brand: { "@type": "Brand", name: "SriArts" },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: now,
      availability: p.madeToOrder
        ? "https://schema.org/PreOrder"
        : "https://schema.org/InStock",
      url: `${SITE.url}/product/${p.slug}`,
    },
  };

  return (
    <div className="container">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="crumbs">
        <Link href="/gallery">Gallery</Link> / <Link href={`/gallery?category=${cat.id}`}>{cat.name}</Link> / {p.name}
      </p>

      <div className="pdp">
        <div className="imgbox wm">
          <Image src={p.image} alt={p.name} fill priority sizes="(max-width: 860px) 100vw, 560px" />
        </div>

        <div>
          <span className="pill"><i /> {cat.name}</span>
          <h1>{p.name}</h1>
          <p className="lede">{p.description}</p>

          <div className="buybox">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <span className="cat">Your artwork</span>
              <span className={`tag ${p.madeToOrder ? "tag-mto" : "tag-ok"}`}>
                {p.madeToOrder ? "Made to order" : "Available now"}
              </span>
            </div>
            <div className="price-row" style={{ paddingTop: 14 }}>
              <span className="price">{inr(now)}</span>
              {SALE.active ? <span className="was">{inr(p.price)}</span> : null}
              {SALE.active ? <span className="tag tag-sale">{SALE.percent}% off</span> : null}
            </div>
            <p className="note">Inclusive of free shipping across India. Final availability and delivery timing are confirmed with SriArts.</p>
            <BuyButtons slug={p.slug} />
          </div>

          <ul className="facts">
            <li>Handmade art · Indian heritage</li>
            <li>{p.madeToOrder ? "Crafted to order, so every piece is slightly unique" : "Ready to ship"}</li>
            <li>Secure payment with UPI, cards and netbanking via Razorpay</li>
          </ul>
          <p className="note">
            Want a different size or finish?{" "}
            <Link href={`/contact?subject=Custom%20Order&piece=${p.slug}`} style={{ textDecoration: "underline", color: "var(--red)" }}>
              Ask about a custom version →
            </Link>
          </p>
        </div>
      </div>

      <section style={{ paddingBottom: 90 }}>
        <div className="head">
          <div>
            <span className="eyebrow">You may also love</span>
            <h2 className="h2">More from the studio</h2>
          </div>
        </div>
        <div className="grid">
          {more.map((x) => (
            <ProductCard key={x.slug} product={x} />
          ))}
        </div>
      </section>
    </div>
  );
}
