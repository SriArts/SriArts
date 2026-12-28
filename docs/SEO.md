# Getting SriArts found on Google

The website code is ready for search engines. These steps need your own accounts.

## 1. Tell Google the site exists (do this first)

1. Open https://search.google.com/search-console and sign in.
2. Choose **URL prefix** and enter `https://sriartsbyshweta.vercel.app`.
3. Choose **HTML tag**. Copy only the code inside `content="..."`.
4. In Vercel: **Settings > Environment Variables**. Add `GOOGLE_SITE_VERIFICATION` with that code, then redeploy.
5. Back in Search Console, press **Verify**.
6. Open **Sitemaps**, enter `sitemap.xml` and press **Submit**.
7. Paste your home page into **URL inspection** and press **Request indexing**. Repeat for the three collection pages.

For Bing, go to https://www.bing.com/webmasters and import the site from Search Console.
If it asks for a code instead, add it in Vercel as `BING_SITE_VERIFICATION`.

## 2. Buy your own domain

A name such as `sriarts.in` is easier to remember and trust, and the reputation you build stays yours.
Do this early, because changing address later means Google has to learn the new one.

1. Add the domain in Vercel under **Settings > Domains**.
2. Set `NEXT_PUBLIC_SITE_URL` to the new address and redeploy. All links for Google update themselves.
3. Set the old `vercel.app` address to redirect to the new domain.
4. Add the new domain in Search Console and submit the sitemap again.

## 3. Get mentioned elsewhere

- Put the website link in your Instagram bio and your Etsy shop's About section.
- Ask happy customers for a photo and an honest review. Never write or buy reviews.
- Ask local craft blogs, exhibitions and interior designers to link to your site.

## 4. If Shopify opens

Do not leave the same products live on both sites. Redirect this site to the Shopify store page by page.

## When adding an artwork

In `src/lib/products.ts`, fill in `seo.title` (up to 50 characters), `seo.description` (up to 160)
and one line in `alts` for each photo, describing what the photo shows.
