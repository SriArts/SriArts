import assert from "node:assert/strict";
import { test } from "node:test";
import { CATALOGUE } from "../src/lib/products.ts";
import { DEFAULT_SETTINGS, buildShop, optionSlug, parseContact, parseProducts, parseSale } from "../src/lib/shop.ts";
import { parseCustomer, parseItems } from "../src/lib/validate.ts";

const shop = (changes) => buildShop({ ...DEFAULT_SETTINGS, ...changes });
const form = (changes = {}) => ({
  ...Object.fromEntries(CATALOGUE.flatMap((p) => [
    [`status:${p.slug}`, "on"],
    ...(p.options ?? [p]).map((o, i) => [`price:${p.options ? optionSlug(p, i) : p.slug}`, String(o.price)]),
  ])),
  ...changes,
});

test("defaults match the catalogue", () => {
  const s = shop();
  assert.equal(s.PRODUCTS.length, CATALOGUE.length);
  for (const p of CATALOGUE) assert.equal(s.currentPrice(s.getProduct(p.slug)), p.price);
});

test("prices, options and sale apply together", () => {
  const s = shop({ sale: { active: true, percent: 25 }, prices: { "durga-mural": 20000, "peacock-royalty--left": 8000, "peacock-royalty": 24000 } });
  assert.equal(s.currentPrice(s.getProduct("durga-mural")), 15000);
  assert.equal(s.currentPrice(s.getProduct("peacock-royalty--left")), 6000);
  assert.equal(s.getProduct("peacock-royalty").options[0].price, 24000);
});

test("hidden pieces and their options are gone, sold out pieces are marked", () => {
  const s = shop({ status: { "peacock-royalty": "hidden", "durga-mural": "sold-out" } });
  assert.equal(s.getProduct("peacock-royalty"), undefined);
  assert.equal(s.getProduct("peacock-royalty--left"), undefined);
  assert.equal(s.getProduct("durga-mural").soldOut, true);
  assert.equal(shop({ status: { "peacock-royalty": "sold-out" } }).getProduct("peacock-royalty--left").soldOut, true);
});

test("product form keeps only changes and rejects bad values", () => {
  assert.deepEqual(parseProducts(form()), { prices: {}, status: {} });
  assert.deepEqual(parseProducts(form({ "price:durga-mural": "20,000", "status:ram-lalla": "hidden" })), {
    prices: { "durga-mural": 20000 }, status: { "ram-lalla": "hidden" },
  });
  for (const bad of ["", "0", "-5", "10.5", "abc", "99999999"])
    assert.equal(typeof parseProducts(form({ "price:durga-mural": bad })), "string", bad);
  assert.equal(typeof parseProducts(form(Object.fromEntries(CATALOGUE.map((p) => [`status:${p.slug}`, "hidden"])))), "string");
  assert.equal(typeof parseProducts({}), "string");
});

test("sale and contact forms are checked", () => {
  assert.deepEqual(parseSale({ active: "on", percent: "30" }), { sale: { active: true, percent: 30 } });
  assert.equal(typeof parseSale({ percent: "100" }), "string");
  const ok = { email: "a@b.co", notifyEmail: "c@d.co", instagram: "https://www.instagram.com/sri.arts/?x=1" };
  assert.deepEqual(parseContact(ok), { ...ok, instagram: "sri.arts" });
  assert.equal(parseContact({ ...ok, instagram: "@sri" }).instagram, "sri");
  assert.equal(typeof parseContact({ ...ok, instagram: "bad name" }), "string");
  assert.equal(typeof parseContact({ ...ok, notifyEmail: "x" }), "string");
});

const customer = { name: "Asha Rao", email: "a@b.in", phone: "98765 43210", address: "12 MG Road", city: "Pune", state: "Maharashtra", pincode: "411001" };

test("mobile numbers are accepted however they are typed", () => {
  for (const phone of ["9876543210", "98765 43210", "09876543210", "919876543210", "+91 98765-43210"])
    assert.equal(parseCustomer({ ...customer, phone }).phone, "9876543210", phone);
  for (const phone of ["12345", "1234567890", "98765432101", "+1 987 654 3210"])
    assert.match(parseCustomer({ ...customer, phone }), /mobile/, phone);
});

test("a long address is refused, never cut short", () => {
  assert.equal(parseCustomer({ ...customer, address: "x".repeat(200) }).address.length, 200);
  assert.match(parseCustomer({ ...customer, address: "x".repeat(201) }), /shorten/);
});

test("every item in an order is recorded, or the order is refused", () => {
  const shop = buildShop(DEFAULT_SETTINGS);
  const all = shop.PRODUCTS.map((p) => ({ slug: p.slug, qty: 1 }));
  const peacock = shop.PRODUCTS.find((p) => p.options);
  const listed = all.filter((i) => i.slug !== "mystery-mini-canvas-collection");
  assert.equal(parseItems(listed, shop).summary.split(", ").length, listed.length);
  assert.match(parseItems([...all, ...[1, 2, 3].map((i) => ({ slug: optionSlug(peacock, i), qty: 1 }))], shop), /split/);
});
