# SriArts

This project holds both SriArts sites.

| Site | Address | Files |
|---|---|---|
| Vercel website | https://sriartsbyshweta.vercel.app | Everything outside `shopify/` |
| Shopify store | https://sriartsshop.myshopify.com | `shopify/` |

- Pushing to `main` updates the Vercel website. It does **not** update the Shopify store.
- Website products and prices are in `src/lib/products.ts`. Shopify's are in the Shopify admin. Change both when a price changes.
- Photos for both are in `public/images/`.
- Shopify setup steps are in `shopify/SETUP.md`.

# Vercel website

Handcrafted Indian heritage art. Next.js (App Router) storefront with a cart and Razorpay checkout, built to deploy on Vercel.

- **Look:** saffron orange, deep red and warm white. Floating pill navigation and a curved 3D artwork carousel on the home page.
- **Pages:** Home, Gallery (search and category filter), Collections, Product pages, Heritage, Contact, Cart, Checkout, Order success.
- **Old links keep working:** `/peacock`, `/hanuman`, `/watch` redirect to the new product pages.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the keys
npm run dev                  # http://localhost:3000
npm run check:data           # verifies every product has an image and a price
```

## Editing the catalogue

Everything lives in `src/lib/products.ts`.

- **Day-to-day changes** (prices, sale, sold out, hidden, contact details, alert email, password) are made in `/admin/settings`. They are saved in a private Vercel Blob file and win over the code.
- **Prices** in the code are the original (non-sale) prices in whole rupees.
- **Google titles, descriptions and photo text:** see `docs/SEO.md`.
- **Add a product:** copy an existing entry, give it a new `slug`, and drop its photo into `public/images/products/<slug>.webp` (about 1400px on the long side).
- **Run a sale:** use `/admin/settings`. Every card, product page, cart total and the Razorpay amount update together.

Prices are always recalculated on the server from this file and the saved settings, so nobody can change a price from the browser.

## Razorpay setup (about 15 minutes)

1. Create an account at <https://razorpay.com> and open the Dashboard. You start in **Test Mode**.
2. Go to **Account & Settings → API Keys → Generate Test Key**. Copy the **Key ID** (`rzp_test_...`) and **Key Secret**. The secret is shown only once.
3. In Vercel open your project → **Settings → Environment Variables** and add:
   - `RAZORPAY_KEY_ID`
   - `RAZORPAY_KEY_SECRET`
   Then redeploy.
4. Test a purchase using Razorpay's test card or UPI details from <https://razorpay.com/docs/payments/payments/test-card-details/>. The payment appears in Dashboard → Transactions, with the customer's name, phone, address and items in the order notes.
5. To accept real money, complete **Activate your account** (business details, PAN, bank account). Once approved, generate **Live Keys** and replace the two Vercel variables with the `rzp_live_...` values. Redeploy.

### Webhook (recommended)

So you are told about every paid order, even if the customer closes the tab right after paying:

1. Razorpay Dashboard → **Settings → Webhooks → Add New Webhook**.
2. URL: `https://YOUR-SITE/api/razorpay/webhook`. Choose a secret you make up.
3. Tick the event **order.paid**. Save.
4. Add the same secret in Vercel as `RAZORPAY_WEBHOOK_SECRET`, then redeploy.

Never commit keys. `.env*` files are git-ignored.

## Orders and tracking

- **Admin:** `/admin`. Log in with `ADMIN_ID` and `ADMIN_PASSWORD` (Vercel → Settings → Environment Variables; `ADMIN_SESSION_SECRET` is also needed). To change the password, use Settings in the panel. If it is forgotten, set a new `ADMIN_PASSWORD` in Vercel and redeploy; that replaces the one from the panel.
- **Customers:** `/track`, or the link `/track/<order ID>` from the order page. It never shows names, addresses or payment details.
- Orders and shipping details are stored in Razorpay, in the order's notes. There is no database. Test keys show test orders and live keys show live orders.
- Refunds are made in the Razorpay dashboard. Fully refunded orders move to the Refunded tab.
- `npm test` checks the order rules.

## Email alerts (recommended)

Contact enquiries and paid-order alerts are emailed to you through [Resend](https://resend.com) (free tier is plenty).

1. Sign up with the email you want alerts on (`sriarts.2014@gmail.com`).
2. Create an API key and add `RESEND_API_KEY` in Vercel. `NOTIFY_EMAIL` and `MAIL_FROM` are optional (see `.env.example`).
3. Until you verify a domain in Resend, emails can only be sent to the address you signed up with, which is exactly what we need here.

Without this key the contact form shows a message asking visitors to email you directly, and paid orders are still visible in the Razorpay dashboard.

## Deploying

Import this GitHub repo in Vercel (framework: Next.js, no extra settings). Add the environment variables above and deploy.

## Notes

- Product photos carry a subtle CSS "SRIARTS ©" overlay (class `wm` in `globals.css`). Remove the `wm` class to turn it off.
- `Krishna Folk Radiance`, `Tribal Heritage Mirror` and `Peacock Royalty` use small source photos (`lowRes: true`). Replace the files in `public/images/products/` with larger ones for a crisper look.
