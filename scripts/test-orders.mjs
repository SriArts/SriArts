// Run with: npm test   (needs Node 22.18 or newer)
import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanOrderId, itemsOf, notesOf, parseShipping, receivedThisMonth, rupees, stageOf, whatsappLink } from "../src/lib/orders.ts";

const paid = (notes = {}, refunded = 0) => ({
  id: "order_x", amount: 1000, amount_paid: 1000, status: "paid", created_at: 1, notes,
  payments: { items: [{ id: "pay_x", amount: 1000, amount_refunded: refunded, status: "captured", created_at: 1 }] },
});

test("stage follows payment, refund and shipping", () => {
  assert.equal(stageOf({ ...paid(), status: "attempted" }), "unpaid");
  assert.equal(stageOf(paid()), "to-ship");
  assert.equal(stageOf(paid({ shipped_at: "", delivered_at: "" })), "to-ship");
  assert.equal(stageOf(paid({ shipped_at: "5" })), "shipped");
  assert.equal(stageOf(paid({ shipped_at: "5", delivered_at: "6" })), "delivered");
  assert.equal(stageOf(paid({}, 400)), "to-ship");
  assert.equal(stageOf(paid({}, 1000)), "refunded");
});

test("empty notes arrive as an array", () => assert.deepEqual(notesOf(paid([])), {}));

test("order IDs are cleaned and checked", () => {
  assert.equal(cleanOrderId(" order_EKwxwAgItmmXdp "), "order_EKwxwAgItmmXdp");
  assert.equal(cleanOrderId("EKwxwAgItmmXdp"), "order_EKwxwAgItmmXdp");
  assert.equal(cleanOrderId("order_../payments"), null);
  assert.equal(cleanOrderId(undefined), null);
});

test("shipping details are checked", () => {
  assert.equal(typeof parseShipping({ courier: "" }), "string");
  assert.equal(typeof parseShipping({ courier: "DTDC", tracking_url: "javascript:alert(1)" }), "string");
  assert.deepEqual(parseShipping({ courier: " DTDC ", tracking_no: "A1" }), {
    courier: "DTDC", tracking_no: "A1", tracking_url: "",
  });
});

test("money and WhatsApp links", () => {
  assert.equal(rupees(1200000), "₹12,000");
  assert.equal(rupees(1050), "₹10.50");
  assert.equal(whatsappLink("+919876543210", "a b"), "https://wa.me/919876543210?text=a%20b");
  assert.equal(whatsappLink("123", "a"), null);
});

test("items text is read back, even when cut short", () => {
  assert.deepEqual(itemsOf("Durga Mural x1, Peacock Royalty (Left panel only) x2"), [
    { name: "Durga Mural", qty: 1 }, { name: "Peacock Royalty (Left panel only)", qty: 2 },
  ]);
  assert.deepEqual(itemsOf("Ram Lalla x1, Tribal Heri"), [{ name: "Ram Lalla", qty: 1 }, { name: "Tribal Heri", qty: 1 }]);
  assert.deepEqual(itemsOf(""), []);
});

test("month total uses Indian dates, paid orders and refunds", () => {
  const at = (iso, o) => ({ ...o, created_at: Date.parse(iso) / 1000 });
  const now = new Date("2026-12-28T12:00:00Z");
  assert.equal(receivedThisMonth([
    at("2026-11-30T19:00:00Z", paid()), // 1 December in India
    at("2026-11-30T18:00:00Z", paid()), // still November
    at("2026-12-10T00:00:00Z", paid({}, 400)),
    at("2026-12-10T00:00:00Z", { ...paid(), status: "attempted" }),
  ], now), 1600);
});
