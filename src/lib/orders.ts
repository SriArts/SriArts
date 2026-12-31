// Order rules shared by the admin and tracking pages. No imports, so scripts/test-orders.mjs can
// run this file directly.
//
// Razorpay is the order store. Shipping details are saved in the order's notes (15 at most:
// checkout uses 9 and the 5 below bring it to 14).

export interface RazorpayPayment {
  id: string;
  amount: number;
  amount_refunded?: number | null;
  status: string;
  method?: string;
  captured?: boolean;
  vpa?: string | null;
  bank?: string | null;
  wallet?: string | null;
  fee?: number | null;
  tax?: number | null;
  email?: string | null;
  contact?: string | null;
  error_description?: string | null;
  created_at: number;
}

export interface RazorpayOrder {
  id: string;
  amount: number;
  amount_paid: number;
  status: string;
  receipt?: string | null;
  /** Razorpay sends an empty array when there are no notes. */
  notes?: Record<string, string> | unknown[];
  created_at: number;
  payments?: { items?: RazorpayPayment[] };
}

export type Stage = "unpaid" | "to-ship" | "shipped" | "delivered" | "refunded";

export const STAGES: Record<Stage, string> = {
  "to-ship": "To ship",
  shipped: "Shipped",
  delivered: "Delivered",
  unpaid: "Unpaid",
  refunded: "Refunded",
};

/** Every order made by this website's checkout has a receipt starting with this. */
export const RECEIPT_PREFIX = "sa_";

export function notesOf(order: RazorpayOrder): Record<string, string> {
  const n = order.notes;
  return n && !Array.isArray(n) ? n : {};
}

export function refundedAmount(payments: RazorpayPayment[] = []): number {
  return payments.reduce((sum, p) => sum + (p.amount_refunded ?? 0), 0);
}

export function stageOf(order: RazorpayOrder, payments = order.payments?.items): Stage {
  if (order.status !== "paid") return "unpaid";
  if (refundedAmount(payments) >= order.amount) return "refunded";
  const n = notesOf(order);
  if (n.delivered_at) return "delivered";
  if (n.shipped_at) return "shipped";
  return "to-ship";
}

/** Accepts an order ID as a customer might paste it. Returns null if it cannot be one. */
export function cleanOrderId(input: unknown): string | null {
  if (typeof input !== "string") return null;
  const id = input.trim().replace(/^#/, "").replace(/^order_/i, "");
  return /^[A-Za-z0-9]{10,30}$/.test(id) ? `order_${id}` : null;
}

export interface Shipping {
  courier: string;
  tracking_no: string;
  tracking_url: string;
}

export function parseShipping(input: Record<string, unknown>): Shipping | string {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const s: Shipping = {
    courier: str(input.courier),
    tracking_no: str(input.tracking_no),
    tracking_url: str(input.tracking_url),
  };
  if (!s.courier) return "Please enter the courier.";
  if (s.courier.length > 60) return "The courier name is too long.";
  if (s.tracking_no.length > 60) return "The tracking number is too long.";
  if (s.tracking_url) {
    if (s.tracking_url.length > 250) return "The tracking link is too long.";
    if (!/^https?:\/\/[^\s]+$/i.test(s.tracking_url) || !URL.canParse(s.tracking_url))
      return "The tracking link must start with https://";
  }
  return s;
}

export function whatsappLink(phone: string, text: string): string | null {
  const digits = phone.replace(/\D/g, "").slice(-10);
  return digits.length === 10 ? `https://wa.me/91${digits}?text=${encodeURIComponent(text)}` : null;
}

export function rupees(paise: number): string {
  const whole = paise % 100 === 0;
  return "₹" + (paise / 100).toLocaleString("en-IN", {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

/** Unix seconds to an Indian date, e.g. "28 Dec 2026". */
export function indiaDate(seconds: number | string, withTime = false): string {
  const date = new Date(Number(seconds) * 1000);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}),
  });
}

export interface OrderedItem {
  name: string;
  qty: number;
}

/** Reads the items text saved at checkout, e.g. "Durga Mural x1, Ram Lalla x2". Older long orders were cut short there. */
export function itemsOf(text = ""): OrderedItem[] {
  const items: OrderedItem[] = [];
  const rest = text.replace(/(.+?) x(\d+)(?:, |$)/g, (_, name: string, qty: string) => {
    items.push({ name, qty: Number(qty) });
    return "";
  });
  if (rest.trim()) items.push({ name: rest.trim(), qty: 1 });
  return items;
}

/** Money kept from orders placed this calendar month in India, in paise. */
export function receivedThisMonth(orders: RazorpayOrder[], now = new Date()): number {
  const month = (d: Date) =>
    d.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit" });
  return orders
    .filter((o) => o.status === "paid" && month(new Date(o.created_at * 1000)) === month(now))
    .reduce((sum, o) => sum + o.amount - refundedAmount(o.payments?.items), 0);
}
