# Hendam v119 — Visual learning and styling

**Base:** `f9532e3` (v118), branch `main`. Date: 11/12/2026 (Riyadh).

## What's new
- Replaced the outfit compatibility view with a direct, searchable visual picker, real catalogue IDs, sensible compatible pieces and up to three complete outfits per selected colour. No mutation observers required for this flow. Denim fit and the shoe/sock context are preserved.
- 14 style schools, 28 original educational outfits with item, colour, fabric and occasion breakdowns. Personal photo albums remain separate.
- Six sock-length illustrations and guidance for all 25 shoe types; links into the existing shoe and accessory guides.
- Colour-wheel examples with actual catalogue item links, alongside the existing wheel and palettes.
- 41 existing academy lessons in three levels with applied quizzes, mistake review, progress and relevant tool links. Stable lesson IDs.
- Compact unified 284-edition fragrance catalogue with ten broad olfactive families, optional subfamilies, tier/brand/strength/occasion/note filters, 24-edition pages and persistent results on returning from details. 25 observed Saudi retail price and bottle-size references with date and source; see `fragrance-prices-v119.js`. Unverified prices or sizes stay unclassified. **No new fragrance bottle images.**
- Smaller editorial covers (`assets/editorial/`), new image assets in `assets/schools/`, corrected precache paths/version. All legacy personal storage keys and data IDs and five primary tabs remain.

## Educational photo prompts
Seven original 2×2 editorial sheets, cropped to 28 portrait WebP files. Shared direction: premium realistic men's fashion photography, full-body adult male models, garments and footwear legible, warm neutral editorial background, identical-sized panels, no text/logos, no overlapping panels, correct anatomy and fabric detail. Individual looks:
- **old-money-classic:** TOP LEFT Old Money: cream short-sleeve knit polo, beige tailored chinos, brown suede loafers. BOTTOM LEFT Old Money: navy long-sleeve Oxford shirt tucked in, ecru pleated trousers, dark brown penny loafers. TOP RIGHT Classic: navy blazer, light blue dress shirt tucked in, medium gray straight wool trousers, brown Derby shoes. BOTTOM RIGHT Classic: beige sport coat, white dress shirt, navy tailored trousers, dark brown Derby shoes.
- **minimal-smart:** TOP LEFT Minimalist: black crew-neck t-shirt, charcoal straight trousers, clean white low-top leather sneakers. BOTTOM LEFT Minimalist: ivory plain t-shirt, dark navy simple straight trousers, clean cream minimalist sneakers. TOP RIGHT Smart Casual: navy knit polo, beige chinos, cognac loafers, understated watch. BOTTOM RIGHT Smart Casual: olive sport jacket, white Oxford shirt, grey tailored trousers, brown suede loafers.
- **business-formal:** TOP LEFT Business Casual: light blue Oxford shirt, gray tailored trousers, polished brown Derby shoes, brown leather belt. BOTTOM LEFT Business Casual: white shirt, navy chinos, brown penny loafers, no tie. TOP RIGHT Formal: tailored navy suit, white dress shirt, navy silk tie, black Oxford shoes. BOTTOM RIGHT Formal: charcoal two-piece suit, pale blue dress shirt, restrained burgundy tie, black Oxford shoes.
- **casual-streetwear:** TOP LEFT Everyday Casual: white crew-neck cotton T-shirt, dark blue straight denim jeans, clean white leather sneakers. BOTTOM LEFT Everyday Casual: navy sweatshirt, light blue straight jeans, white canvas sneakers. TOP RIGHT Streetwear: relaxed black hoodie, olive cargo pants, neutral chunky retro sneakers. BOTTOM RIGHT Streetwear: roomy light grey sweatshirt, wide-leg dark blue denim, chunky grey/cream retro sneakers.
- **summer-beach:** TOP LEFT Summer Style: slightly loose ivory linen shirt with rolled sleeves, light beige linen trousers, tan espadrilles. BOTTOM LEFT Summer Style: pale blue linen shirt, cream chino shorts above knee, clean white canvas sneakers. TOP RIGHT Beach & Resort: tasteful teal camp-collar short sleeve shirt, navy swim shorts, leather slide sandals; modest relaxed summer look. BOTTOM RIGHT Beach & Resort: ivory short-sleeve open collar linen shirt, stone linen shorts, tan espadrilles.
- **winter-evening:** TOP LEFT Winter Style: charcoal turtleneck, camel overcoat, dark blue jeans, brown Chelsea boots. BOTTOM LEFT Winter Style: navy wool coat over cream cable knit sweater, charcoal wool trousers, dark brown Chukka boots. TOP RIGHT Evening Style: black turtleneck, charcoal suit, polished black Chelsea boots. BOTTOM RIGHT Evening Style: deep navy suit, crisp white dress shirt, black leather Oxford shoes, understated watch.
- **athleisure-workwear:** TOP LEFT Athleisure: black hoodie, grey tapered joggers, white athletic sneakers. BOTTOM LEFT Athleisure: navy sweatshirt, charcoal joggers, grey retro running sneakers. TOP RIGHT Workwear & Denim: dark blue denim jacket, cream t-shirt, olive cargo trousers, brown leather service boots. BOTTOM RIGHT Workwear & Denim: tan chore jacket, white cotton T-shirt, dark indigo jeans, dark brown service boots.

## Verification
```sh
node tests/backup.test.cjs
node tests/fragrance.test.cjs
node tests/pages.test.cjs
node tests/hendam2.test.cjs
# Optional real-browser smoke test: requires Playwright Chromium binaries.
node tests/mobile.test.cjs
```
Unit/VM checks cover compatibility for every catalogue item, preserved storage IDs, school images, quizzes, source-linked fragrance prices, catalogue filters and service worker paths. Simulated garment colours are labelled as such. These checks are not a test on a physical iPhone/Safari.
