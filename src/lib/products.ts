// Single source of truth for the SriArts catalogue.
// Prices are the ORIGINAL (non-sale) prices from the old site, in whole rupees.
// The checkout API recomputes every total from this file, so a customer can never
// change a price from the browser.

export const SITE = {
  name: "SriArts",
  tagline: "Handmade Heritage",
  email: "sriarts.2014@gmail.com",
  instagramHandle: "sriarts_2120",
  instagramUrl: "https://www.instagram.com/sriarts_2120/",
  globalShopUrl: "https://www.etsy.com/shop/SriArtsByShweta", // visitors outside India are sent here
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://sriartsbyshweta.vercel.app").replace(/\/+$/, ""),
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

/** Title (without "| SriArts") and description shown in Google results. */
export interface Seo {
  title: string;
  description: string;
}

export interface Category {
  id: CategoryId;
  name: string;
  blurb: string;
  /** What the collection contains, in plain words. */
  kind: string;
  /** Opening paragraph of the collection page. */
  intro: string;
  seo: Seo;
  cover: string; // slug of the product whose image represents the collection
}

const ALL_CATEGORIES: Category[] = [
  {
    id: "sacred-forms",
    name: "Sacred Forms",
    blurb: "Devotional works of Ram, Krishna, Durga, Hanuman and Ganesha.",
    kind: "Devotional sculptures and wall art",
    intro:
      "Handmade devotional art for a pooja room, a prayer corner or a living room wall. The collection includes a Ram Lalla clay sculpture, a Durga relief mural, and Krishna, Hanuman and Ganesha wall art.",
    seo: {
      title: "Hindu God Wall Art & Idols, Handmade",
      description:
        "Handmade devotional art for home and pooja room: Ram Lalla sculpture, Durga mural, Krishna, Hanuman and Ganesha wall art. Free shipping in India.",
    },
    cover: "durga-mural",
  },
  {
    id: "crafted-spaces",
    name: "Crafted Spaces",
    blurb: "Mirrors and clocks that give a home its own character.",
    kind: "Decorative mirrors and wall clocks",
    intro:
      "Handmade decorative mirrors and a wall clock for living rooms, hallways and studios. Choose from mosaic, hand-painted and tribal styles.",
    seo: {
      title: "Handmade Decorative Mirrors & Wall Clocks",
      description:
        "Handmade decorative wall mirrors and clocks in mosaic, hand-painted and tribal Indian styles. Made to order, with free shipping across India.",
    },
    cover: "sunflare-mirror",
  },
  {
    id: "heritage-expressions",
    name: "Heritage Expressions",
    blurb: "Murals and hangings rooted in folk and palace traditions.",
    kind: "Wall murals and hangings",
    intro:
      "Handmade wall decor rooted in Indian folk and palace traditions: a three-panel peacock mural and a hanging of brightly patterned fish.",
    seo: {
      title: "Indian Wall Murals & Folk Art Hangings",
      description:
        "Handmade Indian wall decor: a peacock mural inspired by royal palaces and a colourful folk fish hanging. Made to order, free shipping in India.",
    },
    cover: "peacock-royalty",
  },
  {
    id: "contemporary-canvas-art",
    name: "Contemporary Canvas Art",
    blurb: "Playful small-canvas collections with a modern spirit.",
    kind: "Mini canvas paintings",
    intro:
      "Small hand-painted canvases with a playful, modern spirit. Display them together or on their own.",
    seo: {
      title: "Hand-Painted Mini Canvas Art",
      description:
        "Small hand-painted canvas art with a playful, modern spirit. Display the pieces together or on their own. Free shipping across India.",
    },
    cover: "mystery-mini-canvas-collection",
  },
];

export interface Product {
  slug: string;
  name: string;
  category: CategoryId;
  description: string;
  seo: Seo;
  /** What each photo shows, in the same order as `image` then `images`. */
  alts: string[];
  price: number; // original price, INR
  image: string;
  /** Extra photos (detail, in-room, side angle). Shown as thumbnails on the product page. */
  images?: string[];
  madeToOrder: boolean;
  /** Ways to buy this piece. The first one uses the product's own slug and price. */
  options?: { id: string; label: string; price: number }[];
  /** Set on generated option items: the slug of the product page they belong to. */
  parent?: string;
  /** Extra rows for the Specifications section, e.g. [["Size", "26 x 22.5 inch"], ["Material", "..."]]. */
  specs?: [label: string, value: string][];
  /** Care instructions shown on the product page. */
  care?: string[];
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
    seo: {
      title: "Ram Lalla Idol, Handmade Clay Sculpture",
      description:
        "Handmade Ram Lalla sculpture in air-dry clay with a mirror-work backdrop, inspired by Ayodhya. Deity height 8 inches. Free shipping across India.",
    },
    alts: [
      "Ram Lalla sculpture holding a bow, in front of a round orange backdrop with mirror work",
      "Ram Lalla sculpture on a pedestal, with Shri Ram lettering across the orange backdrop",
    ],
    price: 10990,
    image: img("ram-lalla-main"),
    images: [img("ram-lalla-2")],
    madeToOrder: true,
    lowRes: true,
    specs: [["Art form", "Devotional sculpture"], ["Deity height", "8 inches"], ["Backdrop height", "13 inches"], ["Medium", "Premium air-dry clay"], ["Finish", "Antique gold and hand detailing"], ["Style", "Traditional Indian devotional art"]],
    care: ["Keep in a dry indoor space.", "Avoid direct sunlight.", "Dust gently with a soft dry brush.", "Do not use water or chemicals."],
  },
  {
    slug: "durga-mural",
    name: "Durga Mural",
    category: "sacred-forms",
    description:
      "A powerful textured mural celebrating divine feminine strength and protection.",
    seo: {
      title: "Durga Wall Mural, Handmade Relief Art",
      description:
        "Handmade framed Durga mural in textured relief with metallic detailing, 22.5 × 26 inches. For a pooja room or living room. Free shipping in India.",
    },
    alts: [
      "Framed Durga relief mural with a golden crown, above a pooja shelf with lit lamps",
      "Framed Durga mural on a living room wall above a wooden console",
      "Durga wall mural with its size marked, 22.5 inches wide and 26 inches high, and close-ups of the detail and frame",
    ],
    price: 21000,
    image: img("durga-mural"),
    images: [img("durga-mural-2"), img("durga-mural-3")],
    madeToOrder: true,
    specs: [["Theme", "Divine feminine energy"], ["Art form", "Textured relief mural"], ["Medium", "Mixed media relief work"], ["Finish", "Metallic hand detailing"], ["Dimensions","22.5 × 26 inches (width × height)"], ["Best placed in", "Sacred spaces and interiors"]],
    care: ["Keep indoors away from moisture.", "Avoid prolonged sunlight exposure.", "Clean gently with a soft dry cloth."],
  },
  {
    slug: "krishna-folk-radiance",
    name: "Krishna Folk Radiance",
    category: "sacred-forms",
    description:
      "A devotee gazes in tearful surrender at a luminous Krishna idol, embodying pure Bhakti.",
    seo: {
      title: "Krishna Folk Art Painting, Handmade Relief",
      description:
        "Hand-painted Krishna devotional folk art in relief with layered acrylic detailing, 20 × 32 inches. Made to order, with free shipping across India.",
    },
    alts: [
      "Framed folk art relief of a standing figure in bright traditional dress on a black background",
    ],
    price: 18000,
    image: img("krishna-folk-radiance"),
    madeToOrder: true,
    specs: [["Art form", "Folk and devotional fusion art"], ["Medium", "Hand-painted relief work"], ["Finish", "Layered acrylic detailing"], ["Dimensions","20 × 32 inches (width × height)"]],
    care: ["Keep away from direct sunlight.", "Avoid moisture exposure.", "Clean gently with a dry soft cloth."],
  },
  {
    slug: "tribal-heritage-clock",
    name: "Tribal Heritage Clock",
    category: "crafted-spaces",
    description:
      "A fusion of functionality and handcrafted tribal artistry, this decorative wall clock captures earthy Indian aesthetics through texture, symmetry, and heritage-inspired design.",
    seo: {
      title: "Tribal Art Wall Clock, Handmade in India",
      description:
        "Handmade wall clock with tribal Indian figures and textured detailing, 16 × 21 inches, silent quartz movement. Free shipping across India.",
    },
    alts: [
      "Black framed wall clock with a patterned dial and four golden tribal figures below it",
    ],
    price: 9550,
    image: img("tribal-heritage-clock"),
    madeToOrder: true,
    specs: [["Dimensions","16 × 21 inches"], ["Art form", "Decorative wall clock"], ["Style", "Tribal and rustic Indian art"], ["Finish", "Handcrafted textured detailing"], ["Mechanism", "Silent quartz movement"], ["Best placed in", "Living rooms, studios, hallways"]],
    care: ["Wipe gently with a soft dry cloth.", "Keep away from moisture and water.", "Use good-quality batteries for best performance."],
  },
  {
    slug: "matsya-hanging",
    name: "Matsya Hanging",
    category: "heritage-expressions",
    description:
      "A heritage-inspired hanging artwork reflecting Indian motifs, movement, abundance, and festive memory.",
    seo: {
      title: "Fish Wall Hanging, Handmade Indian Folk Art",
      description:
        "Handmade Matsya wall hanging with four colourful patterned fish, inspired by Indian folk art. 9.5 × 30 inches. Free shipping across India.",
    },
    alts: [
      "Wall hanging of four colourful patterned fish strung one below another, with small bells at the end",
    ],
    price: 6550,
    image: img("matsya-hanging"),
    madeToOrder: true,
    specs: [["Dimensions","9.5 × 30 inches (width × height)"], ["Art form", "Heritage decorative hanging"], ["Medium", "Mixed traditional craft materials"], ["Style", "Indian folk inspired art"]],
    care: ["Keep indoors in a dry environment.", "Avoid prolonged moisture exposure.", "Dust gently with a soft dry cloth or brush."],
  },
  {
    slug: "tribal-heritage-mirror",
    name: "Tribal Heritage Mirror",
    category: "crafted-spaces",
    description:
      "A rustic handcrafted mirror inspired by tribal Indian aesthetics, combining earthy textures, traditional patterns, and raw artistic expression.",
    seo: {
      title: "Round Tribal Wall Mirror, Handmade Wood Frame",
      description:
        "Handmade round wall mirror with a rustic, earth-tone wooden frame inspired by tribal Indian art. 21 × 21 inches. Free shipping across India.",
    },
    alts: [
      "Round wall mirror with a wide bronze-brown frame covered in small cup-shaped details",
    ],
    price: 9999,
    image: img("tribal-heritage-mirror"),
    madeToOrder: true,
    specs: [["Art form", "Tribal decorative mirror"], ["Material", "Wood with handcrafted embellishments"], ["Finish", "Earth-tone rustic texture"], ["Mount", "Wall hanging"], ["Dimensions", "21 × 21 inches"]],
    care: ["Clean the glass with a dry microfibre cloth.", "Avoid water contact with the wooden frame.", "Keep away from high-humidity areas."],
  },
  {
    slug: "peacock-royalty",
    name: "Peacock Royalty",
    category: "heritage-expressions",
    description:
      "A luxurious handcrafted mural inspired by royal Indian palace aesthetics.",
    seo: {
      title: "Peacock Wall Mural, Handmade 3-Panel Art",
      description:
        "Handmade three-panel peacock mural inspired by royal Indian palaces, with gold foil detailing, 4 × 2 feet. Buy it framed or as single panels.",
    },
    alts: [
      "Three-panel peacock mural in red, green and gold with an arch in the centre, on a wooden console",
      "Collage of the peacock mural on a shelf and on a wall, with a close-up of the two peacocks",
    ],
    price: 22000,
    options: [
      { id: "framed", label: "Framed, complete piece", price: 22000 },
      { id: "left", label: "Left panel only", price: 6500 },
      { id: "middle", label: "Middle panel only", price: 11000 },
      { id: "right", label: "Right panel only", price: 6500 },
    ],
    image: img("peacock-royalty"),
    images: [img("peacock-royalty-2")],
    madeToOrder: true,
    specs: [["Art form", "Wall mural panel"], ["Medium", "Mixed media relief art"], ["Finish", "Gold foil and lacquer detailing"], ["Texture work", "Hand-layered dimensional carving"], ["Dimensions", "4 × 2 feet"]],
    care: ["Keep away from moisture and direct water contact.", "Dust gently with a dry cloth or soft brush.", "Avoid wall impact or heavy vibration near the artwork."],
  },
  {
    slug: "sunflare-mirror",
    name: "Sunflare Mirror",
    category: "crafted-spaces",
    description:
      "A radiant mirror inspired by sunlight, Indian folk artistry, and mandala symmetry.",
    seo: {
      title: "Round Sun Mirror, Hand-Painted Mandala Frame",
      description:
        "Hand-painted round wall mirror with a sun and mandala design and mosaic detailing, 18 inches wide. Made to order, free shipping across India.",
    },
    alts: [
      "Round wall mirror with a hand-painted blue frame and red and orange sun petals",
    ],
    price: 7500,
    image: img("sunflare-mirror"),
    madeToOrder: true,
    specs: [["Art form", "Decorative wall mirror"], ["Diameter", "18 inches"], ["Medium", "Hand-painted MDF with mosaic detailing"], ["Finish", "Gloss coated"]],
    care: ["Keep indoors away from moisture and direct sunlight.", "Clean gently with a soft microfibre cloth.", "Avoid harsh chemicals or abrasives."],
  },
  {
    slug: "dream-mosaic-mirror",
    name: "Dream Mosaic Mirror",
    category: "crafted-spaces",
    description:
      "A handcrafted decorative mirror adding colour, reflection, and artistic character to interior spaces.",
    seo: {
      title: "Mosaic Wall Mirror, Handmade Colourful Frame",
      description:
        "Handmade decorative mosaic mirror with a bright frame of patterned tiles, in contemporary Indian style. Made to order, free shipping in India.",
    },
    alts: [
      "Mirror with a bright pink frame set with colourful patterned tiles",
    ],
    price: 5590,
    image: img("dream-mosaic-mirror"),
    madeToOrder: true,
    specs: [["Dimensions","13.5 × 13.5 inches, 10 mm deep"], ["Art form", "Decorative mosaic mirror"], ["Medium", "Handcrafted decorative materials"], ["Style", "Contemporary Indian decorative art"]],
    care: ["Keep indoors in a dry environment.", "Avoid prolonged moisture exposure.", "Clean gently with a soft dry cloth."],
  },
  {
    slug: "baal-roop-hanuman-ji",
    name: "Baal Roop Hanuman Ji",
    category: "sacred-forms",
    description:
      "A devotional portrayal of young Hanuman Ji, celebrating divine innocence, courage, devotion, and the timeless spirit of Indian heritage.",
    seo: {
      title: "Bal Hanuman Wall Art, Handmade Relief Painting",
      description:
        "Handmade Baal Roop Hanuman Ji artwork in acrylic, clay, glass and wood, 16 × 25 inches. Devotional wall art with free shipping across India.",
    },
    alts: [
      "Young Hanuman Ji seated in meditation, surrounded by blue, pink and gold mandala rings with mirror work",
    ],
    price: 9950,
    image: img("baal-roop-hanuman-ji"),
    madeToOrder: true,
    specs: [["Dimensions","16 × 25 inches (width × height)"], ["Materials", "Acrylic, clay, glass, wood"], ["Art form", "Devotional painting"], ["Subject", "Baal Roop Hanuman Ji"], ["Style", "Indian spiritual art"]],
    care: ["Display indoors, away from direct sunlight.", "Keep away from moisture and excessive humidity.", "Avoid touching the painted surface.", "Dust the frame gently with a soft dry cloth."],
  },
  {
    slug: "lord-ganesha",
    name: "Lord Ganesha",
    category: "sacred-forms",
    description:
      "A handcrafted devotional artwork celebrating Lord Ganesha, the symbol of wisdom, auspicious beginnings, and the removal of obstacles.",
    seo: {
      title: "Ganesha Wall Art, Handmade Relief Painting",
      description:
        "Handmade Lord Ganesha artwork in acrylic, clay, mirror and wood, 15 × 24 inches. For your pooja room or entrance. Free shipping across India.",
    },
    alts: [
      "Golden Lord Ganesha seated on a lotus against a red background with mirror work",
    ],
    price: 8500,
    image: img("lord-ganesha"),
    madeToOrder: true,
    specs: [["Dimensions","15 × 24 inches (width × height), 0.2 inch deep"], ["Materials", "Acrylic, clay, mirror, wood"], ["Art form", "Devotional artwork"], ["Subject", "Lord Ganesha"], ["Style", "Indian spiritual art"]],
    care: ["Display indoors, away from direct sunlight.", "Keep away from moisture and excessive humidity.", "Clean gently with a soft dry cloth.", "Avoid harsh chemicals and abrasive materials."],
  },
  {
    slug: "mystery-mini-canvas-collection",
    name: "Mystery Mini Canvas Collection",
    category: "contemporary-canvas-art",
    description:
      "A playful set of six hand-painted mini canvases in a bold cartoon style, full of mystery, curiosity and colour. Display them together or on their own.",
    seo: {
      title: "Mini Canvas Set of 6, Hand-Painted",
      description:
        "A set of six hand-painted mini canvases in a bold cartoon style. Display them together or on their own. Ready to ship across India.",
    },
    alts: [
      "Set of six hand-painted mini canvases",
    ],
    price: 3500,
    image: img("mystery-mini-canvas-collection"),
    images: [img("mystery-mini-canvas-2"), img("mystery-mini-canvas-3"), img("mystery-mini-canvas-4"), img("mystery-mini-canvas-5"), img("mystery-mini-canvas-6"), img("mystery-mini-canvas-7"), img("mystery-mini-canvas-8")],
    madeToOrder: false,
    specs: [["Art form", "Mini canvas collection"], ["Number of canvases", "6"], ["Display", "Arrange together or separately"]],
    care: ["Display indoors.", "Avoid direct sunlight and moisture.", "Handle canvases carefully by the edges.", "Dust gently with a soft dry cloth."],
  },
];

// Hidden from the shop (name and characters belong to Disney). Remove the slug to show it again.
const HIDDEN = new Set(["mystery-mini-canvas-collection"]);

// Everywhere on the site (carousel, index, gallery) lists products from cheapest to most expensive.
export const PRODUCTS: Product[] = CATALOGUE.filter((p) => !HIDDEN.has(p.slug)).sort((a, b) => a.price - b.price);

// Collections with nothing to show are hidden too.
export const CATEGORIES: Category[] = ALL_CATEGORIES.filter((c) => PRODUCTS.some((p) => p.category === c.id));

// Photo used in the Heritage section (a work in progress in the studio).
export const STAGED_NOTE =
  "Studio-style scenes are digitally staged. Every artwork is handmade and may vary slightly in colour and detail.";

export const STUDIO_IMAGE = img("studio-hanuman-in-progress");

// Extra options as buyable items, so the cart and the server can price them. Not listed in the shop.
const OPTION_ITEMS: Product[] = PRODUCTS.flatMap((p) =>
  (p.options ?? []).slice(1).map((o) => ({
    ...p,
    slug: `${p.slug}--${o.id}`,
    name: `${p.name} (${o.label})`,
    price: o.price,
    options: undefined,
    parent: p.slug,
  })),
);

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug) ?? OPTION_ITEMS.find((p) => p.slug === slug);
}

export function getCategory(id: CategoryId): Category {
  return CATEGORIES.find((c) => c.id === id) as Category;
}

/** Price after the (optional) seasonal sale. Always a whole rupee amount. */
export function currentPrice(p: Pick<Product, "price">): number {
  return SALE.active ? Math.round((p.price * (100 - SALE.percent)) / 100) : p.price;
}

/** Adds centimetres to a size written in inches or feet, e.g. "18 inches" -> "18 inches (45.7 cm)". */
export function withCm(value: string): string {
  const m = value.match(/^([\d.]+)(?: × ([\d.]+))? (inches|feet)(.*)$/);
  if (!m) return value;
  const [, a, b, unit, rest] = m;
  const sizes = [a, b].filter(Boolean).map((n) => Number(n) * (unit === "feet" ? 12 : 1));
  const inches = `${sizes.join(" × ")} inches`;
  const cm = `${sizes.map((n) => Math.round(n * 25.4) / 10).join(" × ")} cm`;
  return `${inches} (${cm})${rest}`;
}

export function inr(amount: number): string {
  return "₹" + amount.toLocaleString("en-IN");
}
