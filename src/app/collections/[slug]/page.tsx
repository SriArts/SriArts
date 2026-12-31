import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ProductCard from "@/components/ProductCard";
import { POLICY } from "@/lib/policies";
import { ALL_CATEGORIES, CATALOGUE, STAGED_NOTE } from "@/lib/products";
import { breadcrumbJsonLd, collectionJsonLd, pageMeta } from "@/lib/seo";
import { getShop } from "@/lib/shop-server";

type Props = { params: Promise<{ slug: string }> };

// Do not set dynamicParams to false here: a settings change refreshes these pages, and they would turn into 404s.

export function generateStaticParams() {
  // Includes collections the owner has emptied for now, so they work again when a piece returns.
  return ALL_CATEGORIES.filter((c) => CATALOGUE.some((p) => p.category === c.id)).map((c) => ({ slug: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { CATEGORIES, getProduct } = await getShop();
  const c = CATEGORIES.find((x) => x.id === slug);
  if (!c) return {};
  const cover = getProduct(c.cover);
  return pageMeta({
    ...c.seo,
    path: `/collections/${c.id}`,
    image: cover ? { url: cover.image, alt: cover.alts[0] } : undefined,
  });
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const { CATEGORIES, PRODUCTS } = await getShop();
  const c = CATEGORIES.find((x) => x.id === slug);
  if (!c) notFound();

  const items = PRODUCTS.filter((p) => p.category === c.id);
  const others = CATEGORIES.filter((x) => x.id !== c.id);

  return (
    <div className="container">
      <JsonLd data={collectionJsonLd(c, items)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Collections", path: "/collections" },
          { name: c.name, path: `/collections/${c.id}` },
        ])}
      />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/collections">Collections</Link> / {c.name}
      </nav>
      <header className="page-head rv" style={{ paddingTop: 20 }}>
        <span className="eyebrow">{c.kind}</span>
        <h1>{c.name}</h1>
        <p className="lede">{c.intro}</p>
      </header>

      <h2 className="sr-only">Artworks in {c.name}</h2>
      <div className="pgrid" style={{ paddingBottom: 0 }}>
        {items.map((p, i) => (
          <ProductCard key={p.slug} product={p} priority={i < 4} index={i} />
        ))}
      </div>
      <p className="staged-note">{STAGED_NOTE}</p>

      <section className="legal" style={{ paddingTop: 40 }}>
        <h2>Can I order a custom size or colour?</h2>
        <p>
          Yes. Tell us the size, colours and idea, and we reply with a design idea and a price estimate.{" "}
          <Link href="/contact?subject=Custom%20Order#custom">See how custom orders work</Link>.
        </p>
        <h2>How much is delivery?</h2>
        <p>
          Shipping is free across India. Pieces are made to order, so we confirm the delivery time with you after
          you order. <Link href="/shipping-policy">Read the shipping policy</Link>.
        </p>
        <h2>Can I return a piece?</h2>
        <p>
          Yes, within {POLICY.returnDays} days of delivery, and you pay the return shipping. Pieces made to
          your own design, size or colours have different rules. <Link href="/refund-policy">Read the refund policy</Link>.
        </p>
        <h2>More collections</h2>
        <ul>
          {others.map((o) => (
            <li key={o.id}>
              <Link href={`/collections/${o.id}`}>{o.name}</Link>: {o.blurb}
            </li>
          ))}
          <li>
            <Link href="/gallery">See every artwork</Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
