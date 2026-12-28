// The shop as customers see it: the catalogue in products.ts plus what the owner changed in
// /admin/settings. Pages get it from getShop() on the server or useShop() in the browser.
// Relative .ts import so scripts/test-shop.mjs can run this file directly.
import {
  ALL_CATEGORIES, CATALOGUE, DEFAULT_CONTACT, SALE_TITLE,
  type Category, type CategoryId, type Product,
} from "./products.ts";

export type Status = "sold-out" | "hidden";

/** What the owner can change. Safe to send to the browser: never put private values here. */
export interface ShopSettings {
  sale: { active: boolean; percent: number };
  /** Prices that differ from the catalogue, by the slug that goes in the cart. */
  prices: Record<string, number>;
  /** Pieces that are not on normal sale, by product slug. */
  status: Record<string, Status>;
  email: string;
  instagram: string;
}

export const DEFAULT_SETTINGS: ShopSettings = {
  sale: { active: false, percent: 25 },
  prices: {},
  status: {},
  ...DEFAULT_CONTACT,
};

export const optionSlug = (p: Product, index: number) =>
  index === 0 ? p.slug : `${p.slug}--${p.options![index].id}`;

export function buildShop(settings: ShopSettings) {
  const { sale, prices, status } = settings;

  // Everywhere on the site lists products from cheapest to most expensive.
  const PRODUCTS: Product[] = CATALOGUE.filter((p) => status[p.slug] !== "hidden")
    .map((p) => ({
      ...p,
      price: prices[p.slug] ?? p.price,
      soldOut: status[p.slug] === "sold-out",
      options: p.options?.map((o, i) => ({ ...o, price: prices[optionSlug(p, i)] ?? o.price })),
    }))
    .sort((a, b) => a.price - b.price);

  // Extra options as buyable items, so the cart and the server can price them. Not listed in the shop.
  const optionItems: Product[] = PRODUCTS.flatMap((p) =>
    (p.options ?? []).slice(1).map((o, i) => ({
      ...p,
      slug: optionSlug(p, i + 1),
      name: `${p.name} (${o.label})`,
      price: o.price,
      options: undefined,
      parent: p.slug,
    })),
  );

  return {
    SALE: { ...sale, title: SALE_TITLE },
    email: settings.email,
    instagram: { handle: settings.instagram, url: `https://www.instagram.com/${settings.instagram}/` },
    PRODUCTS,
    /** Collections with nothing to show are left out. */
    CATEGORIES: ALL_CATEGORIES.filter((c) => PRODUCTS.some((p) => p.category === c.id)),
    getProduct: (slug: string): Product | undefined =>
      PRODUCTS.find((p) => p.slug === slug) ?? optionItems.find((p) => p.slug === slug),
    getCategory: (id: CategoryId) => ALL_CATEGORIES.find((c) => c.id === id) as Category,
    /** Price after the (optional) sale. Always a whole rupee amount. */
    currentPrice: (p: { price: number }): number =>
      sale.active ? Math.round((p.price * (100 - sale.percent)) / 100) : p.price,
  };
}

export type Shop = ReturnType<typeof buildShop>;

// ---------- Checks for the settings forms. Each returns the new values or an error message. ----------

type Form = Record<string, unknown>;
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseSale(form: Form): Pick<ShopSettings, "sale"> | string {
  const percent = Number(text(form.percent));
  if (!Number.isInteger(percent) || percent < 1 || percent > 90)
    return "The discount must be a whole number from 1 to 90.";
  return { sale: { active: form.active === "on", percent } };
}

export function parseProducts(form: Form): Pick<ShopSettings, "prices" | "status"> | string {
  const prices: ShopSettings["prices"] = {};
  const status: ShopSettings["status"] = {};
  for (const p of CATALOGUE) {
    const items = p.options?.map((o, i) => ({ slug: optionSlug(p, i), price: o.price })) ?? [p];
    for (const item of items) {
      const price = Number(text(form[`price:${item.slug}`]).replace(/,/g, "") || NaN);
      if (!Number.isInteger(price) || price < 1 || price > 1_000_000)
        return `${p.name}: the price must be a whole number from 1 to 10,00,000.`;
      if (price !== item.price) prices[item.slug] = price;
    }
    const s = form[`status:${p.slug}`];
    if (s === "sold-out" || s === "hidden") status[p.slug] = s;
    else if (s !== "on") return `${p.name}: please choose a status.`;
  }
  if (CATALOGUE.every((p) => status[p.slug] === "hidden")) return "At least one artwork must stay visible.";
  return { prices, status };
}

export function parseContact(
  form: Form,
): (Pick<ShopSettings, "email" | "instagram"> & { notifyEmail: string }) | string {
  const email = text(form.email);
  const notifyEmail = text(form.notifyEmail);
  // Accepts a handle, @handle or a pasted profile link.
  const instagram = text(form.instagram)
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
    .replace(/^@/, "")
    .replace(/[/?].*$/, "");
  if (email.length > 120 || !EMAIL.test(email)) return "Please enter a valid contact email.";
  if (!/^[A-Za-z0-9._]{1,30}$/.test(instagram)) return "Please enter a valid Instagram name.";
  if (notifyEmail.length > 120 || !EMAIL.test(notifyEmail)) return "Please enter a valid email for order alerts.";
  return { email, instagram, notifyEmail };
}
