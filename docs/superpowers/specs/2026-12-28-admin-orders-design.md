# Admin orders and customer tracking

Approved 28 December 2026.

**Why:** one person runs SriArts orders. They need one place to see orders, check payments and mark
parcels shipped, and customers need a link that shows where their order is.

**Goals:** `/admin` with one login; order list (To ship, Shipped, Delivered, Unpaid, Refunded, All) with
search; order page with customer, items, payment and shipping form; `/track` for customers.

**Non-goals:** courier sync, refunds from the site, Shopify or Etsy orders, several staff logins.

**Must not happen:** customer name, phone, address or payment details on a tracking page; saving
shipping details wiping the customer's details.

## Approaches
1. **Razorpay as the store (chosen).** Shipping details go in the order's notes. No new account, and
   past orders appear. Limit: 15 notes per order, short text only.
2. Separate database. Allows long notes and more users, but is another service to maintain.
3. Shopify's admin. Would mean moving checkout to Shopify.

## How it works
- Checkout uses 9 notes. We add 5: `courier`, `tracking_no`, `tracking_url`, `shipped_at`, `delivered_at`.
- Razorpay does not document whether an update replaces or merges notes, so we always send the full set.
  Clearing a value stores an empty string.
- Only orders whose receipt starts with `sa_` (created by this site) are shown.
- Login: `ADMIN_ID`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`. Signed, http-only cookie, 7 days.
  Every admin page and action checks it. Wrong attempts are delayed and limited per server instance.
