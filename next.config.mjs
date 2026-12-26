/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // 90 is used for hero and product photos so artwork stays crisp.
    qualities: [75, 90],
  },
  // Keep links from the old SriArts site working.
  async redirects() {
    return [
      { source: "/peacock", destination: "/product/peacock-royalty", permanent: true },
      { source: "/hanuman", destination: "/product/baal-roop-hanuman-ji", permanent: true },
      { source: "/watch", destination: "/product/tribal-heritage-clock", permanent: true },
      { source: "/gravity-falls", destination: "/product/mystery-mini-canvas-collection", permanent: true },
      { source: "/product/gravity-falls-canvas-collection", destination: "/product/mystery-mini-canvas-collection", permanent: true },
      { source: "/upcoming-artwork", destination: "/gallery", permanent: false },
    ];
  },
};

export default nextConfig;
