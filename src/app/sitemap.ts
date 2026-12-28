import type { MetadataRoute } from "next";
import { SITE } from "@/lib/products";
import { getShop } from "@/lib/shop-server";
import { POLICY } from "@/lib/policies";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { CATEGORIES, PRODUCTS } = await getShop();
  const pages = ["", "/gallery", "/collections", "/heritage", "/contact"].map((p) => ({
    url: `${SITE.url}${p}`,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));
  const collections = CATEGORIES.map((c) => ({
    url: `${SITE.url}/collections/${c.id}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));
  const products = PRODUCTS.map((p) => ({
    url: `${SITE.url}/product/${p.slug}`,
    images: [p.image, ...(p.images ?? [])].map((src) => `${SITE.url}${src}`),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  // Policy pages join the sitemap once the owner has approved them.
  const policies = POLICY.approved
    ? ["/shipping-policy", "/refund-policy", "/terms", "/privacy"].map((p) => ({
        url: `${SITE.url}${p}`,
        changeFrequency: "yearly" as const,
        priority: 0.3,
      }))
    : [];
  return [...pages, ...collections, ...products, ...policies];
}
