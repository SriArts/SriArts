# SriArts

Files for the SriArts Shopify store: https://sriartsshop.myshopify.com

| Folder | What is inside |
|---|---|
| `shopify/theme/` | The store design (Shopify theme) |
| `shopify/sriarts-theme.zip` | The same design, ready to upload |
| `shopify/import/` | Product list and old-link redirects |
| `shopify/content/` | Policy drafts and page text |
| `shopify/preview/` | Early screenshots of the design |
| `shopify/SETUP.md` | Setup steps |
| `images/` | Artwork photos and logo |

- Products, prices and orders are managed in Shopify, not here.
- Changes made in Shopify's theme editor do not appear here by themselves.
- The old website is in the `backup-vercel-site` branch.
- `vercel.json` stops Vercel from deploying this branch, so the old website is not replaced.
- `shopify/import/products.csv` loads photos from `images/` through GitHub, so the project must be public if you import it again.
