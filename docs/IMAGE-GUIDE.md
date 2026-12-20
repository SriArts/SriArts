# SriArts photo guide: sharp, vibrant product images

The website can only be as sharp as the photo you give it. Follow these conditions and every piece will look crisp in the 3D carousel, the gallery and on the product page.

## 1. File requirements

| | Requirement |
|---|---|
| Size | **At least 1600 px on the long side.** Best: 2000 to 3000 px. Anything under 1000 px will look soft |
| Shape | **Portrait, 4:5** (for example 2000 × 2500). Square (1:1) works for small pieces and canvases |
| Format | JPG, PNG or WebP. Keep the original camera file |
| How to send | As a **document or file**, never through WhatsApp or Instagram photo sharing. They shrink and compress photos. Use Google Drive, email attachment, or WhatsApp "Document" |
| Do not | Screenshot the website, crop an already small photo larger, or add filters, text, frames or watermarks. The site adds its own subtle "SRIARTS ©" mark |

## 2. Shots for each product (in this order)

1. **Hero shot:** straight on, the whole piece, nothing cut off. This is the carousel and gallery image.
2. **In a room:** the piece on a wall or shelf, so people can feel its size.
3. **Detail close-ups (2 or 3):** texture, mirror work, painted pattern, gold lines. Hold the camera 20 to 30 cm away and tap the screen to focus.
4. **Side angle:** shows depth for sculptures and framed pieces.
5. **Scale shot:** a hand or a familiar object next to it.
6. *(Optional)* **Process shot:** your hands working on it.

Name files like `ram-lalla-1.jpg`, `ram-lalla-2.jpg`. Number 1 is the hero.

## 3. Light and colour (what makes it vibrant)

- Shoot near a **window in soft daylight**, or outdoors in open shade. Mid-morning is ideal.
- **No flash.** No direct harsh sun, which burns out the colours and makes hard shadows.
- Avoid mixed bulbs (yellow lamp plus daylight). Turn room lights off.
- Keep the white balance true: the red should look like your red, not orange or pink. If it looks off, tap a white or grey area to set it.
- Do not over-saturate when editing. A small brightness lift is enough.

## 4. Composition

- The piece should fill **about 70 to 80%** of the frame, centred, with a little space around it. The site crops to 4:5, so leave margin on all sides.
- **Plain, uncluttered background:** a warm plain wall, cream cloth or wood. Remove stray objects, cables and clutter.
- Keep the camera **level and straight**. For wall pieces, stand square to the piece so the edges do not lean.
- Avoid reflections. For mirrors, stand slightly to the side so you and the phone are not in the glass.

## 5. Phone camera settings

- Clean the lens first.
- Use the **main (1x) camera**, or 2x if it is a real optical zoom. Do not pinch to zoom digitally.
- Turn on **HDR** and the grid lines. Keep the phone steady: use a tripod, or rest your elbows on a table.
- Highest quality setting, not "high efficiency" or compressed modes.

## 6. Authenticity

Please use **real photos of the actual piece** you will make and ship. Staged or computer-generated mockups can disappoint customers and lead to returns and complaints. A few current images look like rendered scenes (some mirrors and the Gravity Falls easel). If those are mockups, replace them with real photos.

## 7. Where the photos go in the code

- Hero photo: `public/images/products/<slug>.webp`, as set in `src/lib/products.ts`.
- Extra photos: put them in `public/images/products/` and list them under `images: [...]` for that product. They appear as thumbnails on the product page.
- Convert to WebP at quality 90, about 1800 px on the long side, or send the originals and we will do it.
- If a product photo is still small, keep `lowRes: true` on it until you replace it.

## Still below the guide today (please re-shoot or re-send)

| Product | Current size | Target |
|---|---|---|
| Peacock Royalty | 390 × 318 | 2000 px or more on the long side |
| Ram Lalla | 479 × 811 | 2000 px or more on the long side |
| Clock, Matsya Hanging, Krishna Folk Radiance, Tribal Heritage Mirror | 895 × 1120 | Fine for now, sharper at 1600 px or more |
