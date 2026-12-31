import type { Shop } from "@/lib/shop";

export interface Customer {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

/** Longest address that fits in the order. Longer ones are refused, never cut short. */
export const MAX_ADDRESS = 200;

export interface OrderItem {
  slug: string;
  qty: number;
}

const str = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

/** Indian mobile numbers as people type them: 98765 43210, 098765..., 9198765... or +91 98765... */
const mobile = (v: unknown) => str(v, 30).replace(/\D/g, "").replace(/^(?:91|0)(?=\d{10}$)/, "");

/** The order's items are saved in one Razorpay note, which holds up to 256 characters. */
const MAX_SUMMARY = 250;

export function parseCustomer(input: unknown): Customer | string {
  const o = (input ?? {}) as Record<string, unknown>;
  const c: Customer = {
    name: str(o.name, 80),
    email: str(o.email, 120).toLowerCase(),
    phone: mobile(o.phone),
    address: str(o.address, 1000),
    city: str(o.city, 60),
    state: str(o.state, 60),
    pincode: str(o.pincode, 6),
  };
  if (c.name.length < 2) return "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email)) return "Please enter a valid email.";
  if (!/^[6-9]\d{9}$/.test(c.phone))
    return "Please enter a valid 10-digit Indian mobile number.";
  if (c.address.length < 5) return "Please enter your full delivery address.";
  if (c.address.length > MAX_ADDRESS) return `Please shorten the address to ${MAX_ADDRESS} characters.`;
  if (c.city.length < 2) return "Please enter your city.";
  if (c.state.length < 2) return "Please enter your state.";
  if (!/^\d{6}$/.test(c.pincode)) return "Please enter a valid 6-digit PIN code.";
  return c;
}

export function parseItems(
  input: unknown,
  { currentPrice, getProduct }: Shop,
): { items: OrderItem[]; total: number; summary: string } | string {
  if (!Array.isArray(input) || input.length === 0) return "Your cart is empty.";
  if (input.length > 20) return "Too many items in one order.";

  const merged = new Map<string, number>();
  for (const raw of input) {
    const slug = str((raw as Record<string, unknown>)?.slug, 80);
    const qty = Number((raw as Record<string, unknown>)?.qty);
    const product = getProduct(slug);
    if (!product || product.soldOut) return "One of the items in your cart is no longer available.";
    if (!Number.isInteger(qty) || qty < 1 || qty > 10) return "Invalid quantity.";
    merged.set(slug, Math.min(10, (merged.get(slug) ?? 0) + qty));
  }

  let total = 0;
  const parts: string[] = [];
  const items: OrderItem[] = [];
  for (const [slug, qty] of merged) {
    const p = getProduct(slug)!;
    total += currentPrice(p) * qty;
    parts.push(`${p.name} x${qty}`);
    items.push({ slug, qty });
  }
  const summary = parts.join(", ");
  if (summary.length > MAX_SUMMARY) return "That is a lot of different items. Please split them into two orders.";
  return { items, total, summary };
}
