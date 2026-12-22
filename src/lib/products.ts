// Single source of truth for the SriArts catalogue.
// Prices are the ORIGINAL (non-sale) prices from the old site, in whole rupees.
// The checkout API recomputes every total from this file, so a customer can never
// change a price from the browser.

export const SITE = {
  name: "SriArts",
  tagline: "Handmade Heritage",
  email: "sriarts.2104@gmail.com",
  instagramHandle: "sriarts_2120",
  instagramUrl: "https://www.instagram.com/sriarts_2120/",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sri-arts.vercel.app",
};

// Turn a seasonal sale on or off here. When active, every price drops by `percent`
// everywhere (cards, product pages, cart and the Razorpay order amount).
export const SALE = {
  active: false,
  percent: 25,
  title: "SriArts Celebration",
};

export type CategoryId =
  | "sacred-forms"
  | "crafted-spaces"
  | "heritage-expressions"
  | "contemporary-canvas-art";

export interface Category {
  id: CategoryId;
  name: string;
  blurb: string;
  cover: string; // slug of the product whose image represents the collection
}

export const CATEGORIES: Category[] = [
  {
    id: "sacred-forms",
    name: "Sacred Forms",
    blurb: "Devotional works of Ram, Krishna, Durga, Hanuman and Ganesha.",
    cover: "durga-mural",
  },
  {
    id: "crafted-spaces",
    name: "Crafted Spaces",
    blurb: "Mirrors and clocks that give a home its own character.",
    cover: "sunflare-mirror",
  },
  {
    id: "heritage-expressions",
    name: "Heritage Expressions",
    blurb: "Murals and hangings rooted in folk and palace traditions.",
    cover: "peacock-royalty",
  },
  {
    id: "contemporary-canvas-art",
    name: "Contemporary Canvas Art",
    blurb: "Playful small-canvas collections with a modern spirit.",
    cover: "gravity-falls-canvas-collection",
  },
];

export interface Product {
  slug: string;
  name: string;
  category: CategoryId;
  description: string;
  price: number; // original price, INR
  image: string;
  /** Extra photos (detail, in-room, side angle). Shown as thumbnails on the product page. */
  images?: string[];
  madeToOrder: boolean;
  /** Extra rows for the Specifications section, e.g. [["Size", "26 x 22.5 inch"], ["Material", "..."]]. */
  specs?: [label: string, value: string][];
  /** Set when the supplied photo is too small to look sharp at full size. */
  lowRes?: boolean;
}

const img = (slug: string) => `/images/products/${slug}.webp`;

const CATALOGUE: Product[] = [
  {
    slug: "ram-lalla",
    name: "Ram Lalla",
    category: "sacred-forms",
    description:
      "A handcrafted devotional sculpture inspired by the sacred heritage of Ayodhya.",
    price: 12000,
    image: img("ram-lalla"),
    madeToOrder: true,
  },
  {
    slug: "durga-mural",
    name: "Durga Mural",
    category: "sacred-forms",
    description:
      "A powerful textured mural celebrating divine feminine strength and protection.",
    price: 21000,
    image: img("durga-mural"),
    images: [img("durga-mural-2"), img("durga-mural-3")],
    madeToOrder: true,
  },
  {
    slug: "krishna-folk-radiance",
    name: "Krishna Folk Radiance",
    category: "sacred-forms",
    description:
      "A devotee gazes in tearful surrender at a luminous Krishna idol, embodying pure Bhakti.",
    price: 18000,
    image: img("krishna-folk-radiance"),
    madeToOrder: true,
  },
  {
    slug: "tribal-heritage-clock",
    name: "Tribal Heritage Clock",
    category: "crafted-spaces",
    description:
      "A fusion of functionality and handcrafted tribal artistry, this decorative wall clock captures earthy Indian aesthetics through texture, symmetry, and heritage-inspired design.",
    price: 21000,
    image: img("tribal-heritage-clock"),
    madeToOrder: true,
  },
  {
    slug: "matsya-hanging",
    name: "Matsya Hanging",
    category: "heritage-expressions",
    description:
      "A heritage-inspired hanging artwork reflecting Indian motifs, movement, abundance, and festive memory.",
    price: 8500,
    image: img("matsya-hanging"),
    madeToOrder: true,
  },
  {
    slug: "tribal-heritage-mirror",
    name: "Tribal Heritage Mirror",
    category: "crafted-spaces",
    description:
      "A rustic handcrafted mirror inspired by tribal Indian aesthetics, combining earthy textures, traditional patterns, and raw artistic expression.",
    price: 18000,
    image: img("tribal-heritage-mirror"),
    madeToOrder: true,
  },
  {
    slug: "peacock-royalty",
    name: "Peacock Royalty",
    category: "heritage-expressions",
    description:
      "A luxurious handcrafted mural inspired by royal Indian palace aesthetics.",
    price: 27000,
    image: img("peacock-royalty"),
    images: [img("peacock-royalty-2")],
    madeToOrder: true,
  },
  {
    slug: "sunflare-mirror",
    name: "Sunflare Mirror",
    category: "crafted-spaces",
    description:
      "A radiant mirror inspired by sunlight, Indian folk artistry, and mandala symmetry.",
    price: 11000,
    image: img("sunflare-mirror"),
    madeToOrder: true,
  },
  {
    slug: "dream-mosaic-mirror",
    name: "Dream Mosaic Mirror",
    category: "crafted-spaces",
    description:
      "A handcrafted decorative mirror adding colour, reflection, and artistic character to interior spaces.",
    price: 10000,
    image: img("dream-mosaic-mirror"),
    madeToOrder: true,
  },
  {
    slug: "baal-roop-hanuman-ji",
    name: "Baal Roop Hanuman Ji",
    category: "sacred-forms",
    description:
      "A devotional portrayal of young Hanuman Ji, celebrating divine innocence, courage, devotion, and the timeless spirit of Indian heritage.",
    price: 18000,
    image: img("baal-roop-hanuman-ji"),
    madeToOrder: true,
  },
  {
    slug: "lord-ganesha",
    name: "Lord Ganesha",
    category: "sacred-forms",
    description:
      "A handcrafted devotional artwork celebrating Lord Ganesha, the symbol of wisdom, auspicious beginnings, and the removal of obstacles.",
    price: 15000,
    image: img("lord-ganesha"),
    madeToOrder: true,
  },
  {
    slug: "gravity-falls-canvas-collection",
    name: "Gravity Falls Canvas Collection",
    category: "contemporary-canvas-art",
    description:
      "A playful six-piece mini canvas collection inspired by the mysterious world, curious characters, and unforgettable atmosphere of Gravity Falls.",
    price: 3500,
    image: img("gravity-falls-canvas"),
    madeToOrder: false,
  },
];

// Everywhere on the site (carousel, index, gallery) lists products from cheapest to most expensive.
export const PRODUCTS: Product[] = [...CATALOGUE].sort((a, b) => a.price - b.price);

// Photo used in the Heritage section (a work in progress in the studio).
export const STAGED_NOTE =
  "Studio-style scenes are digitally staged. Every artwork is handmade and may vary slightly in colour and detail.";

export const STUDIO_IMAGE = img("studio-hanuman-in-progress");

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getCategory(id: CategoryId): Category {
  return CATEGORIES.find((c) => c.id === id) as Category;
}

/** Price after the (optional) seasonal sale. Always a whole rupee amount. */
export function currentPrice(p: Pick<Product, "price">): number {
  return SALE.active ? Math.round((p.price * (100 - SALE.percent)) / 100) : p.price;
}

export function inr(amount: number): string {
  return "₹" + amount.toLocaleString("en-IN");
}
