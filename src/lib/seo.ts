import type { Metadata } from "next";
import { POLICY } from "@/lib/policies";
import { SITE, type Category, type Product } from "@/lib/products";
import type { Shop } from "@/lib/shop";

const DEFAULT_IMAGE = { url: "/images/products/durga-mural.webp", alt: "Framed Durga relief mural by SriArts" };

/** Title, description, canonical link and share preview for one page. `path` starts with "/". */
export function pageMeta({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "en_IN",
      url: path,
      title: `${title} | ${SITE.name}`,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image" },
  };
}

const abs = (path: string) => `${SITE.url}${path}`;
const ORG_ID = `${SITE.url}/#organization`;

const RETURNS = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "IN",
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
  merchantReturnDays: POLICY.returnDays,
  returnMethod: "https://schema.org/ReturnByMail",
  returnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
  merchantReturnLink: abs("/refund-policy"),
};

export function siteJsonLd({ email, instagram }: Shop) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "OnlineStore",
        "@id": ORG_ID,
        name: SITE.name,
        alternateName: "SriArts by Shweta",
        url: SITE.url,
        logo: abs("/images/logo-mark.png"),
        image: abs(DEFAULT_IMAGE.url),
        description: "Handmade Indian heritage art: devotional sculptures, relief murals, mirrors and wall hangings.",
        email,
        areaServed: { "@type": "Country", name: "India" },
        sameAs: [instagram.url, SITE.globalShopUrl],
        ...(POLICY.approved ? { hasMerchantReturnPolicy: RETURNS } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        name: SITE.name,
        alternateName: "SriArts by Shweta",
        url: SITE.url,
        inLanguage: "en-IN",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: abs(t.path),
    })),
  };
}

export function collectionJsonLd(c: Category, items: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: c.name,
    description: c.seo.description,
    url: abs(`/collections/${c.id}`),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
        url: abs(`/product/${p.slug}`),
      })),
    },
  };
}

export function productJsonLd(p: Product, { currentPrice, getCategory }: Shop) {
  const url = abs(productPath(p));
  const offer = (o: { price: number; label?: string }) => ({
    "@type": "Offer",
    ...(o.label ? { name: o.label } : {}),
    url,
    priceCurrency: "INR",
    price: currentPrice(o),
    // Google has no "made to order" value, and PreOrder is only for unreleased products.
    availability: `https://schema.org/${p.soldOut ? "OutOfStock" : "InStock"}`,
    itemCondition: "https://schema.org/NewCondition",
    seller: { "@id": ORG_ID, "@type": "Organization", name: SITE.name },
    // Shipping details are left out until there is a delivery time: Google requires one.
    ...(POLICY.approved ? { hasMerchantReturnPolicy: RETURNS } : {}),
  });
  const material = p.specs?.find(([label]) => ["Medium", "Material", "Materials"].includes(label))?.[1];

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.seo.description,
    image: [p.image, ...(p.images ?? [])].map(abs),
    url,
    sku: p.slug,
    category: getCategory(p.category).name,
    brand: { "@type": "Brand", name: SITE.name },
    ...(material ? { material } : {}),
    additionalProperty: (p.specs ?? []).map(([name, value]) => ({ "@type": "PropertyValue", name, value })),
    offers: p.options ? p.options.map(offer) : offer(p),
  };
}

/** The page a piece lives on. Single panels of a set share the page of the full piece. */
export function productPath(p: Product) {
  return `/product/${p.parent ?? p.slug}`;
}

export function productMeta(p: Product, { getProduct }: Shop): Metadata {
  const page = (p.parent && getProduct(p.parent)) || p;
  return pageMeta({
    ...page.seo,
    path: productPath(p),
    image: { url: page.image, alt: page.alts[0] },
  });
}
