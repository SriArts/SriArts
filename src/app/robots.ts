import type { MetadataRoute } from "next";
import { SITE } from "@/lib/products";

export default function robots(): MetadataRoute.Robots {
  return {
    // Cart, checkout, order, tracking and admin pages carry a noindex tag instead: Google must open a page to see it.
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
