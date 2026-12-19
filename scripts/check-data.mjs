// Sanity-checks the catalogue: unique slugs, images exist, prices are whole rupees.
// Run with: npm run check:data
import { readFileSync, existsSync } from "node:fs";

const src = readFileSync(new URL("../src/lib/products.ts", import.meta.url), "utf8");
const blocks = [...src.matchAll(/slug: "([^"]+)"[\s\S]*?price: (\d+),[\s\S]*?image: img\("([^"]+)"\)/g)];

let bad = 0;
const seen = new Set();
for (const [, slug, price, image] of blocks) {
  if (seen.has(slug)) { console.error("Duplicate slug:", slug); bad++; }
  seen.add(slug);
  if (!existsSync(new URL(`../public/images/products/${image}.webp`, import.meta.url))) {
    console.error("Missing image for", slug); bad++;
  }
  if (Number(price) <= 0) { console.error("Bad price for", slug); bad++; }
  console.log(`${slug.padEnd(34)} ₹${Number(price).toLocaleString("en-IN")}`);
}
console.log(`\n${blocks.length} products checked, ${bad} problem(s).`);
process.exit(bad ? 1 : 0);
