# Moving SriArts to Shopify

Do the steps in order. Your current website stays online the whole time; nothing here changes it. The new shop stays private until step 14.

Want to see it first? Open `preview/home.html` and `preview/product-peacock-royalty.html`. They were made on a computer with sample data, so the cart and checkout do not work there.

Shopify sometimes renames buttons. If a label is slightly different, look for the closest match.

## Set up the shop

**1. Create the store.** Sign up at shopify.com with India as the country. Name the store **SriArts**, because the name appears in the header and footer.

**2. Settings > General.** Check the currency is Indian rupee (INR). Under Store defaults, open **Change currency formatting** and use `₹{{amount}}` in the first box. Add your GSTIN in Shopify's billing settings too.

**3. Settings > Taxes and duties.** To keep the prices exactly as they are on the site today, tick **Include sales tax in product price and shipping rate**. Without it, tax may be added on top at checkout. Ask your accountant which GST rate applies to each artwork.

## Add your artworks

**4. Make two boxes for details.** Do this before importing. Go to **Settings > Metafields and metaobjects > Products > Add definition**, twice:

| Name | Namespace and key | Type |
|---|---|---|
| Specs | `custom.specs` | Multi-line text |
| Care | `custom.care` | Multi-line text |

The key must match exactly. In Specs, write one detail per line, like `Medium: Mixed media relief art`. In Care, write one tip per line.

**5. Import the artworks.** Go to **Products > Import** and choose `import/products.csv`. You should get 12 products: 11 active and 1 draft.
   - Open Peacock Royalty and check its 4 options and prices.
   - Leave **Mystery Mini Canvas Collection** as a draft. It is hidden on purpose for copyright reasons.
   - If photos are missing, open the product and drag them in from the `public/images/products` folder. The import copies photos from your public GitHub project, so do not make that project private until the import is done.

**6. Make three collections.** Go to **Products > Collections > Add collection**. For each one, add the condition **Type is equal to** the same name. Paste the descriptions from `content/READ-ME-FIRST.md`.
   - Sacred Forms
   - Crafted Spaces
   - Heritage Expressions

   Later artworks join by themselves when you fill in their Type. Add the tag `made-to-order` to anything made after ordering. The theme makes the Gallery page (all artworks) by itself.

## Add the design

**7. Upload the theme.** Go to **Online Store > Themes > Import theme > Upload zip file** and choose `sriarts-theme.zip`. Publish it when it finishes. The shop is still private behind its password.

**8. Make two pages.** Go to **Online Store > Pages > Add page**. Leave the text box empty.
   - Title **Heritage**, theme template **heritage**
   - Title **Contact**, theme template **contact**

   Their addresses must be `/pages/heritage` and `/pages/contact`.

**9. Policies.** Read `content/READ-ME-FIRST.md`, then paste the four policies in **Settings > Policies**. They are drafts and some lines need your decision.

**10. Menus.** Nothing to do. The header and footer already have the right links. To change them later, make a menu in **Content > Menus** and pick it in **Edit theme > Header**.

To change words, photos or colours, use **Online Store > Themes > Edit theme**. Boxes marked "buyers in India only" hold the free-delivery wording, so other countries never see it.

## Delivery, payment and countries

**11. Delivery.** Go to **Settings > Shipping and delivery**. Keep one zone, **India**, with a flat rate of **0**. Remove other zones for now.

**12. Razorpay.** Your Razorpay account must be approved first. Go to **Settings > Payments**, search for **01 Cards, UPI, NB, Wallets by Razorpay**, install and activate it. Turn on **Test mode**.

**13. Countries.** Go to **Markets**. Keep **India** active. Leave **International** as draft or inactive, or create it as a draft.

   Do not turn International on until you have decided:
   - prices for buyers abroad (waiting for courier quotes)
   - delivery cost and time for each region
   - who pays customs duty
   - shipping and refund wording for those countries
   - whether Razorpay has enabled international cards on your account

   When ready: go to **Markets > Catalogs > Create catalog**, keep the currency as INR, and enter a percentage increase or a price for each artwork. Attach the catalog to International, add its shipping zone and rates, then make the market active. The country selector then appears by itself.

   With Razorpay, buyers abroad still pay in rupees, at your international price. Their bank converts it.

## Test and go live

**14. Test, then open.** Checkout needs a paid Shopify plan.
   1. With Razorpay in test mode, buy one normal artwork and one Peacock panel, on a phone and on a computer.
   2. Check the total, free delivery and tax.
   3. Send yourself a message from the Contact page.
   4. Turn Razorpay test mode **off**, place one small real order, then refund it.
   5. Remove the password in **Online Store > Preferences**.

**15. Domain.** Buy or connect your own domain in **Settings > Domains**. The current `sri-arts.vercel.app` address belongs to Vercel and cannot be moved to Shopify.

**16. Old links.** Go to **Content > Menus > URL redirects > Import** and choose `import/redirects.csv`. These work only for the domain connected to Shopify. Links to `sri-arts.vercel.app` need a separate small change on Vercel.

**17. Later.** Keep the old site up until real orders have worked on Shopify for a while. Then have the Vercel address forward to the new domain. Never take orders on both at once.

## Still needed from you

I left these blank instead of guessing:

- [ ] Packed weight and box size for each artwork (needed for courier rates abroad)
- [ ] Stock. Nothing is tracked, so artworks never show as sold out. For a one-off piece, turn on **Track quantity**
- [ ] SKUs, if you want them
- [ ] Customs (HS) code and country of origin, before selling abroad
- [ ] GST rate for each artwork
- [ ] International prices and delivery charges
- [ ] Approval of the four policies and the Heritage text
- [ ] A larger Ram Lalla photo (the current one is only 479 pixels wide)
