import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { SITE } from "@/lib/products";
import { ShopProvider } from "@/lib/shop-context";
import { getSettings } from "@/lib/shop-server";
import Header from "@/components/Header";
import { AbroadDialog } from "@/components/Region";
import Footer from "@/components/Footer";
import StoreOnly from "@/components/StoreOnly";
import RevealObserver from "@/components/RevealObserver";

const head = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-head-face",
  display: "swap",
});
const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body-face",
  display: "swap",
});
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif-face",
  display: "swap",
});

const HOME_TITLE = "SriArts | Handmade Indian Art, Murals & Mirrors";
const HOME_DESCRIPTION =
  "Handmade Indian heritage art: devotional sculptures, Durga and Ganesha wall art, peacock murals and decorative mirrors. Free shipping across India.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: HOME_TITLE,
    template: "%s | SriArts",
  },
  description: HOME_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "SriArts",
    locale: "en_IN",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [{ url: "/images/products/durga-mural.webp", alt: "Framed Durga relief mural by SriArts" }],
  },
  twitter: { card: "summary_large_image" },
  // Lets Google show large photo previews.
  robots: { index: true, follow: true, "max-image-preview": "large" },
  // Codes from Google Search Console and Bing Webmaster Tools (see docs/SEO.md).
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#7a0e12",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <html lang="en-IN" className={`${head.variable} ${body.variable} ${serif.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <ShopProvider settings={settings}><CartProvider>
          <RevealObserver />
          <StoreOnly><Header /></StoreOnly>
          <main id="main">{children}</main>
          <StoreOnly>
            <Footer />
            <AbroadDialog />
          </StoreOnly>
        </CartProvider></ShopProvider>
      </body>
    </html>
  );
}
