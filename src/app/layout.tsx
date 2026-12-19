import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { SITE } from "@/lib/products";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const body = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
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
  themeColor: "#f26a1b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
