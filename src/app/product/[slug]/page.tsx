import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BuyButtons from "@/components/BuyButtons";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import OptionBuy from "@/components/OptionBuy";
import {
  PRODUCTS,
  SALE,
  SITE,
  STAGED_NOTE,
  currentPrice,
  getCategory,
  getProduct,
  inr,
  withCm,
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
  const sameCat = PRODUCTS.filter((x) => x.slug !== p.slug && x.category === p.category);
  const others = PRODUCTS.filter((x) => x.slug !== p.slug && x.category !== p.category);
  const more = [...sameCat, ...others].slice(0, 4);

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
      availability: p.madeToOrder ? "https://schema.org/PreOrder" : "https://schema.org/InStock",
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
        <ProductGallery images={[p.image, ...(p.images ?? [])]} name={p.name} />

        <aside className="pdp-info">
          <span className="eyebrow">{cat.name}</span>
          <h1>{p.name}</h1>
          <p className="lede">{p.description}</p>

          <div className="pdp-price">
            <span className="price">{p.options ? `From ${inr(Math.min(...p.options.map(currentPrice)))}` : inr(now)}</span>
            {SALE.active ? <span className="was">{inr(p.price)}</span> : null}
            {SALE.active ? <span className="tag tag-sale">{SALE.percent}% off</span> : null}
            <small>Free shipping in India</small>
          </div>

          {p.options ? <OptionBuy product={p} /> : <BuyButtons slug={p.slug} />}
          <p className="staged-note">{STAGED_NOTE}</p>

          <div className="acc">
            <details open>
              <summary>The piece</summary>
              <ul>
                <li>{p.madeToOrder ? "Handmade to order, so each one is slightly unique" : "Available now and ready to ship"}</li>
                {p.category !== "contemporary-canvas-art" ? (
                  <li>Inspired by Indian heritage and craftsmanship</li>
                ) : null}
                <li>
                  {p.madeToOrder
                    ? "Final availability and timing confirmed by SriArts"
                    : "Stock is confirmed by SriArts before dispatch"}
                </li>
              </ul>
            </details>
            <details open>
              <summary>Specifications</summary>
              <ul>
                {[
                  ["Collection", cat.name],
                  ["Craft", "Handmade"],
                  ["Availability", p.madeToOrder ? "Made to order" : "Ready to ship"],
                  ...(p.specs ?? []),
                ].map(([label, value]) => (
                  <li key={label}>
                    <strong>{label}:</strong> {withCm(value)}
                  </li>
                ))}
              </ul>
            </details>
            {p.care?.length ? (
              <details>
                <summary>Care</summary>
                <ul>
                  {p.care.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </details>
            ) : null}
            <details>
              <summary>Shipping &amp; payment</summary>
              <p>
                Shipping is free across India. Pay securely with UPI, cards or netbanking through
                Razorpay. After your order we confirm the delivery timeline with you personally.
              </p>
            </details>
            <details>
              <summary>Want it different?</summary>
              <p>
                Ask for another size or finish.{" "}
                <Link
                  href={`/contact?subject=Custom%20Order&piece=${p.slug}`}
                  style={{ textDecoration: "underline", color: "var(--red)", fontWeight: 700 }}
                >
                  Request a custom version →
                </Link>
              </p>
            </details>
          </div>
        </aside>
      </div>

      <section className="related">
        <div className="shead rv">
          <div>
            <span className="eyebrow">Keep looking</span>
            <h2 className="h2">More from the <em className="accent">studio</em></h2>
          </div>
        </div>
        <div className="pgrid" style={{ paddingBottom: 0 }}>
          {more.map((x, i) => (
            <ProductCard key={x.slug} product={x} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
