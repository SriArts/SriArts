import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { SITE } from "@/lib/products";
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "SriArts | Handmade Indian Heritage Art",
    template: "%s | SriArts",
  },
  description:
    "Museum-quality sculptures, relief murals, mirrors and traditional Indian craftsmanship, handmade to order. Free shipping across India.",
  keywords: [
    "SriArts",
    "Indian art",
    "handmade art",
    "heritage art",
    "Ram Lalla",
    "Krishna",
    "Durga",
    "Hanuman",
    "Ganesha",
    "decorative mirrors",
  ],
  openGraph: {
    type: "website",
    siteName: "SriArts",
    title: "SriArts | Handmade Indian Heritage Art",
    description:
      "Celebrating heritage, devotion and the feeling of home. Handmade to order, shipped free across India.",
    images: ["/images/products/durga-mural.webp"],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#7a0e12",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable} ${serif.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <CartProvider>
          <RevealObserver />
          <StoreOnly><Header /></StoreOnly>
          <main id="main">{children}</main>
          <StoreOnly>
            <Footer />
            <AbroadDialog />
          </StoreOnly>
        </CartProvider>
      </body>
    </html>
  );
}
