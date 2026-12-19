import type { MetadataRoute } from "next";
import { PRODUCTS, SITE } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/gallery", "/collections", "/heritage", "/contact"].map((p) => ({
    url: `${SITE.url}${p}`,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));
  const products = PRODUCTS.map((p) => ({
    url: `${SITE.url}/product/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  return [...pages, ...products];
}
