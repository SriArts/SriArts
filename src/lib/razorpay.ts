import { RECEIPT_PREFIX, notesOf, type RazorpayOrder, type RazorpayPayment } from "@/lib/orders";

// Server only: uses the Razorpay secret.
async function api(path: string, init: RequestInit = {}): Promise<Response> {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) throw new Error("Razorpay keys are not set.");
  return fetch(`https://api.razorpay.com/v1${path}`, {
    ...init,
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
    headers: {
      Authorization: "Basic " + Buffer.from(`${keyId}:${keySecret}`).toString("base64"),
      "Content-Type": "application/json",
    },
  });
}

async function fail(what: string, res: Response): Promise<never> {
  console.error(what, res.status, (await res.text()).slice(0, 300));
  throw new Error(`${what} (${res.status}).`);
}

const isOurs = (o: RazorpayOrder) => (o.receipt ?? "").startsWith(RECEIPT_PREFIX);

const PAGE = 100;
const MAX_PAGES = 10;

/** This website's orders, newest first. `more` is true when older ones were left out. */
export async function listOrders(): Promise<{ orders: RazorpayOrder[]; more: boolean }> {
  const orders: RazorpayOrder[] = [];
  let more = false;
  for (let page = 0; page < MAX_PAGES; page++) {
    const res = await api(`/orders?count=${PAGE}&skip=${page * PAGE}&expand[]=payments`);
    if (!res.ok) await fail("Could not load orders", res);
    const { items } = (await res.json()) as { items: RazorpayOrder[] };
    orders.push(...items);
    if (items.length < PAGE) break;
    more = page === MAX_PAGES - 1;
  }
  return { orders: orders.filter(isOurs).sort((a, b) => b.created_at - a.created_at), more };
}

/** One order with its payments, or null if this website has no such order. */
export async function getOrder(
  id: string,
): Promise<{ order: RazorpayOrder; payments: RazorpayPayment[] } | null> {
  const path = `/orders/${encodeURIComponent(id)}`;
  const res = await api(path);
  if (res.status === 400 || res.status === 404) return null;
  if (!res.ok) await fail("Could not load the order", res);
  const order = (await res.json()) as RazorpayOrder;
  if (!isOurs(order)) return null;

  const pay = await api(`${path}/payments`);
  if (!pay.ok) await fail("Could not load the payments", pay);
  const { items } = (await pay.json()) as { items: RazorpayPayment[] };
  return { order, payments: items };
}

/**
 * Saves shipping details on the order. Razorpay does not say whether an update replaces or merges
 * notes, so the customer's existing details are always sent back along with the changes.
 */
export async function updateNotes(order: RazorpayOrder, changes: Record<string, string>): Promise<void> {
  const res = await api(`/orders/${encodeURIComponent(order.id)}`, {
    method: "PATCH",
    body: JSON.stringify({ notes: { ...notesOf(order), ...changes } }),
  });
  if (!res.ok) await fail("Could not save the order", res);
}
