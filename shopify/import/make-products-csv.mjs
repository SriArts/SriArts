// Rebuilds products.csv from the old website's catalogue (src/lib/products.ts).
// You only need this if the photo web addresses change. Needs Node 22.18 or newer.
//
//   node shopify/import/make-products-csv.mjs https://address-where-the-photos-are
//
// The address must open <address>/images/products/durga-mural.webp without a login.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const base = (process.argv[2] ?? 'https://raw.githubusercontent.com/SriArts/SriArts/main/public').replace(/\/+$/, '');

// Hidden products are not exported by the website, so read a temporary copy that exports the full list.
const source = fs.readFileSync(path.join(here, '../../src/lib/products.ts'), 'utf8');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sriarts-'));
const copy = path.join(tmp, 'products.ts');
const patched = source
  .replace('const CATALOGUE:', 'export const CATALOGUE:')
  .replace('const ALL_CATEGORIES:', 'export const ALL_CATEGORIES:')
  .replace('const HIDDEN =', 'export const HIDDEN =');
fs.writeFileSync(copy, patched);
const { CATALOGUE, ALL_CATEGORIES, HIDDEN, withCm } = await import(pathToFileURL(copy).href);
fs.rmSync(tmp, { recursive: true });

const SPECS = 'Specifications (product.metafields.custom.specs)';
const CARE = 'Care (product.metafields.custom.care)';
const columns = [
  'Title', 'URL handle', 'Description', 'Vendor', 'Type', 'Tags', 'Published on online store', 'Status',
  'Option1 name', 'Option1 value', 'Price', 'Requires shipping',
  'Product image URL', 'Image position', 'Image alt text', SPECS, CARE,
];

const products = [...CATALOGUE].sort((a, b) => HIDDEN.has(a.slug) - HIDDEN.has(b.slug) || a.price - b.price);
const rows = [];
for (const p of products) {
  const category = ALL_CATEGORIES.find((c) => c.id === p.category).name;
  const images = [p.image, ...(p.images ?? [])];
  const variants = p.options ?? [{ label: 'Default Title', price: p.price }];
  const hidden = HIDDEN.has(p.slug);
  for (let i = 0; i < Math.max(images.length, variants.length); i++) {
    const row = { 'URL handle': p.slug };
    if (i === 0) {
      Object.assign(row, {
        Title: p.name,
        Description: p.description,
        Vendor: 'SriArts',
        Type: category,
        Tags: [p.category, p.madeToOrder ? 'made-to-order' : ''].filter(Boolean).join(', '),
        'Published on online store': hidden ? 'FALSE' : 'TRUE',
        Status: hidden ? 'Draft' : 'Active',
        'Option1 name': p.options ? 'Option' : 'Title',
        [SPECS]: (p.specs ?? []).map(([label, value]) => `${label}: ${withCm(value)}`).join('\n'),
        [CARE]: (p.care ?? []).join('\n'),
      });
    }
    if (variants[i]) {
      row['Option1 value'] = variants[i].label;
      row.Price = variants[i].price.toFixed(2);
      row['Requires shipping'] = 'TRUE';
    }
    if (images[i]) {
      row['Product image URL'] = base + images[i];
      row['Image position'] = i + 1;
      row['Image alt text'] = images.length > 1 ? `${p.name}, view ${i + 1} of ${images.length}` : p.name;
    }
    rows.push(row);
  }
}

const cell = (v = '') => (/[",\n]/.test(String(v)) ? `"${String(v).replaceAll('"', '""')}"` : String(v));
const csv = [columns, ...rows.map((r) => columns.map((c) => r[c]))].map((r) => r.map(cell).join(',')).join('\n') + '\n';
fs.writeFileSync(path.join(here, 'products.csv'), csv);
console.log(`Wrote products.csv: ${products.length} products, ${rows.length} rows, photos from ${base}`);
