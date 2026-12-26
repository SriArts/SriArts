# SriArts launch checklist

Last updated 23 December 2026. Tags: **YOU** = only you can do it, **ME** = Claude does it once unblocked, **BOTH** = we do it together.

## 1. Already done (no action needed)

- New site on Next.js with the 3D carousel and orange, white and red palette
- 12 products with original prices, free India shipping, cart, Razorpay checkout (server-side prices, signature check)
- Razorpay webhook for paid-order emails, contact form, email alerts via Resend
- Animations: hero intro, carousel swipe and progress bar, scroll reveals, page fades, hover motion (all switch off for people who prefer reduced motion)
- Carousel edge cuts fixed (taller stage, soft fade at the screen edges)
- Draft policy pages: Shipping, Refunds and cancellations, Terms, Privacy
- Favicon, error page, 404 page, sitemap, robots, product SEO data
- Redirects from the old `/peacock`, `/hanuman`, `/watch` links
- Carousel fixed (the intro animation had flattened the 3D; edge cards no longer clipped, checked at 4 screen sizes)
- All lists sorted by price, cheapest first
- Contemporary Canvas Art now has its cover image
- Staged-scene disclosure under the gallery and on every product page; corner marks removed from the 4 staged photos
- Peacock Royalty and Durga Mural: new title photos plus extra photos
- Gravity Falls set renamed to Mystery Mini Canvas Collection (old links redirect) with 7 new photos
- **Specifications and Care sections on every product page**, from your old site's data (dimensions, medium, finish, care tips)
- "The piece" lines fixed: the heritage line no longer shows on the canvas set, and ready-to-ship items say stock is confirmed before dispatch

## 1b. Still to check on your side (I cannot run the full site here)

- [ ] `git pull`, `npm install`, `npm run dev` and look at the home page, gallery, a product page, cart and checkout
- [ ] Tell me anything that looks wrong: send a screenshot or the error text
- [ ] Phone view: open the site on your phone (same Wi-Fi, use the Network address that `npm run dev` prints)

## 2. Inputs I need from you

| # | What | Why | Who |
|---|---|---|---|
| 1 | Done: **`art10`** is Baal Roop Hanuman Ji, already in the shop | Nothing needed | - |
| 2 | **Larger photo** for Ram Lalla (479 px). Peacock Royalty is now done | It looks soft. See `docs/IMAGE-GUIDE.md` | YOU |
| 3 | Optional extra photos per piece (in a room, close-ups, side) | Product pages show them stacked | YOU |
| 4 | Your **logo file** (PNG/SVG, transparent background) | The site uses a simple sun mark and text | YOU |
| 5 | A **phone or WhatsApp number**, if you want it public | Only email and Instagram are on the site | YOU |
| 6 | Your **business name and address** as it should appear | Razorpay's review and the policy pages usually ask for it | YOU |
| 7 | Done: **Krishna Folk Radiance** size confirmed as 32 × 20 inches (already on the site) | Nothing needed | - |
| 8 | Your **delivery time estimate** per product (for example "3 to 4 weeks") | The policies currently say we confirm timing after the order | YOU |
| 9 | **Size** of each mini canvas (sizes for all other pieces are now on the site) | Not given yet | YOU |
| 10 | Durga Mural: confirm the frame, back hanger and materials shown in the infographic | Size (26 × 22.5 inches) is already from the old file | YOU |

## 3. Decisions and approvals I need

1. **Policy wording.** Please read the four policy pages. The draft defaults are: cancel free within 24 hours if crafting has not started; report damage within 48 hours of delivery; refunds in 5 to 7 business days; ship to all of India only. Tell me what to change. Nothing is marked "approved" (so the draft banner stays on and the pages stay out of Google) until you say so. I am not a lawyer, so consider a quick check by one.
2. **Prices.** Confirm the original prices are final (for example Ram Lalla ₹12,000), shipping stays free, and the 25% sale stays off. Note: your old data file lists lower base prices (for example Ram ₹6,000, Durga ₹27,500) that a pricing step then changed. I kept the prices you approved.
3. **Mystery Mini Canvas Collection (renamed, show name removed from the site).** Renaming lowers the risk but does not remove it, because the paintings still show recognisable cartoon characters owned by another company. Safest: original characters, or a licence. Still needed: final prices for the set of 6 (1 ready to ship) and the single and two-character canvases (made to order), and how you want them offered.
4. **Photos.** Confirm the staged photos, including the new Peacock Royalty ones, match your real, finished pieces. Customers should receive what they see.
5. **Heritage page text.** Two paragraphs are my wording, not yours. Approve or send your own.
6. **How I deliver changes.** I currently push straight to `main`, which will go live once Vercel is connected. Prefer that, or pull requests you approve first?

## 4. Accounts and permissions (only you can grant these)

| Service | What you do | Notes |
|---|---|---|
| **GitHub** | Done. I have push access to `SriArts/sriarts` | Nothing more needed |
| **Vercel** | Sign in, **Import** the GitHub repo, framework Next.js, deploy | I cannot access Vercel. Vercel's free Hobby plan is meant for personal, non-commercial use, so a shop taking payments normally needs a paid plan. Check Vercel's current terms |
| **Razorpay** | Create the account, complete activation (KYC), generate keys, create the webhook | Test keys first, live keys after approval |
| **Resend** | Free account using sriarts.2104@gmail.com, create an API key | Until you verify a domain, it can only email your own address, which is what we need |
| **Domain** (optional) | Buy a domain and point it to Vercel | Looks more trustworthy than a `vercel.app` address |

**Secrets rule:** never paste a Razorpay Key Secret, webhook secret or Resend key into chat or the code. Enter them only in Vercel under Settings → Environment Variables.

## 5. Conditions to meet before going live

- **Razorpay activation** usually needs: a live website showing products, prices, contact details and the four policies (done in draft), plus your business PAN, bank account and identity or business documents. Check Razorpay's current list when you apply.
- **Policies approved** (section 3), then I switch them from draft to approved.
- **A full test payment in Razorpay Test Mode** works from order to the email alert, on both phone and computer.
- **Photo conditions** in `docs/IMAGE-GUIDE.md`: at least 1600 px on the long side, portrait 4:5, soft daylight, plain background, real photos of the real piece.
- **Env vars set in Vercel:** `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `RESEND_API_KEY` (and optionally `NOTIFY_EMAIL`, `MAIL_FROM`, `NEXT_PUBLIC_SITE_URL`).
- **Ask your accountant** whether you need GST registration or other tax steps for selling online.

## 6. Step-by-step launch order

1. **YOU:** run it locally (`git pull`, `npm install`, `npm run dev`) and tell me anything that looks wrong. Send screenshots or errors.
2. **YOU:** send the inputs in section 2 and the answers in section 3.
3. **ME:** add new photos and logo, edit the policies, set them to approved.
4. **YOU:** import the repo into Vercel and deploy. Send me the preview link.
5. **YOU:** create Razorpay test keys, add the env vars in Vercel, redeploy. Add the webhook (README steps).
6. **BOTH:** place a test order. I check the flow with you.
7. **YOU:** complete Razorpay activation and switch to live keys.
8. **YOU:** optional domain, then submit the site to Google Search Console.

## 7. Nice to have later

- Online order tracking page, product reviews you collect yourself, gift wrapping option
- A Hindi version of the site
- Analytics (we would then update the privacy page)
