import assert from "node:assert/strict";
import { test } from "node:test";
import { CATALOGUE } from "../src/lib/products.ts";
import { DEFAULT_SETTINGS, buildShop, optionSlug, parseContact, parseProducts, parseSale } from "../src/lib/shop.ts";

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
