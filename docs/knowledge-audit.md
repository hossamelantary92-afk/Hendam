# HENDAM — Knowledge audit

## Method and boundaries

- Baseline: v158 (`0fee76a55b58cec155375b5b3673ff7b51067fba`), 120 stable Academy lessons; the 20 v158 entries are not counted again.
- The 100 remaining lessons are grouped into five 20-lesson releases. `academy-audit-data.js` is the single registry of source articles, source scopes and lesson corrections. The base renderer is enhanced once in `academy-audit.js`; no new navigation, lessons, quiz, image replacements or storage migrations.
- A lesson is **source-supported** when the linked source has been opened, relevant passages read and its direct URL successfully retrieved on the recorded date. This describes support for the identified claims only; HENDAM's examples, local weather adaptations and preferences are editorial. Source-supported does **not** mean independently validated in every respect.
- We track editorial coverage separately from source support and from final quality audit. Prior 255/355 editorial coverage is the user's confirmed baseline, not a claim of 255 fully documented items.
- `tests/academy-audit-smoke.py` checks actual rendering of all 120 lesson keys, exact educational image sources, collapsible reviews and references, 150 catalogue objects, linked catalogue dialogs, saved progress, main destinations, mobile-width overflow, service worker install/core assets and offline reload with isolated synthetic storage.
- Sources with inaccessible direct links are replaced with relevant accessible articles, or clearly marked for follow-up; do not count link availability alone as evidence.

## v159 — Batch 2: foundations and fabrics

- 20 additional lessons, 40/120 academy editorial reviews, 275/355 editorial coverage (77.5%). 20 new source-supported lessons; v158's partial source coverage is not counted as newly verified.
- Topics: flexible wardrobe, fit, balance, pattern scale, neutrals, garment labels, cotton, linen, wool, cashmere, polyester blends, leather/suede, fibre vs fabric construction, fabric weight, texture and saturation.
- Corrected rigid style rules, separated air permeability from fibre content and fabric weight, distinguished care instructions from styling advice, and supplied Egyptian/Gulf examples with direct catalogue item links.
- Each source in the new registry was read for its specified scope; 20 distinct article/PDF URLs returned HTTP 200 on 2026-12-12 (the Saudi Loro Piana page returned 403 and was replaced with the accessible cashmere guide).
- Local browser test: all 120 lessons rendered, zero runtime errors, 414×896 mobile viewport, progress and images preserved, catalogue dialog, navigation, all five destinations and offline audit passed. Direct checks and deployment verification are tracked separately at release time.

## v160 — Batch 3: colour, texture, seasonal coordination and fit

- 20 additional lessons (40 since v158), 60/120 academy, 295/355 editorial coverage (83.1%); 20 new source-supported lessons (40 cumulative since v159).
- Clarified sock length and colour as context-dependent, trouser break and rise, seersucker construction, seasonal layers, monochrome vs neutrals, complementary colours, pattern scale, non-mandatory 60–30–10, Black Tie facing, garment fit and brand-specific cut labels.
- 14 additional distinct directly retrieved and read article URLs returned HTTP 200, plus reused verified sources; specific supported points are attached to each lesson in the central registry.

## v161 — Batch 4: measurements, casual clothing and care

- 20 additional lessons (60 since v158), 80/120 Academy, 315/355 editorial coverage (88.7%); 60 additional source-supported lessons since v159.
- Corrected body vs garment measurements; distinguished fit labels and vents, Casual/Smart Casual/Business Casual; clarified denim washes, cargo, joggers vs sweatpants, shorts vs swim trunks, rain protection, care-label compatibility, drying, ironing and leather/suede care.
- 23 additional distinct direct sources opened and relevant passages read, all successfully returned HTTP 200. Inaccessible FashionBeans, Whirlpool/LG/AEG links were replaced rather than treated as validated. Separate clothing care instructions and manufacturer guidance from HENDAM's styling advice.

## v162 — Batch 5: finishing details, care and fragrance

- 20 additional lessons (80 since v158), 100/120 Academy, 335/355 editorial coverage (94.4%). 80 new source-supported lessons in the central registry.
- Corrected leather vs suede care, shoe formality, watch/strap selection, weather and water-resistance caveats, sock length/colour, tie proportions, cufflinks and tie bars, belts vs braces, sunglasses UV protection, bags, and fragrance family/concentration/testing/usage distinctions.
- 19 additional directly checked article/PDF links were read for their specified claims (including Hodinkee, Seiko, He Spoke Style, Put This On, FDA and The Perfume Society). Excluded a blocked perfume-storage article and two nominally successful HTTP responses that did not deliver the referenced PDF content.
- Preserved the fragrance lessons' original learning shortcuts; the extended outfit/fragrance lesson now opens the existing fragrance finder.

## v163 — Batch 6 and Academy teaching-depth revision

- 20 remaining lessons on style traditions, tailoring and formal dress complete the 100 lessons added since v158; all 120 stable Academy lesson keys have initial editorial coverage. This gives 355/355 (100%) **initial editorial coverage**, not a completed final knowledge quality audit.
- Based on the user's feedback that the lessons read like brief tips, the existing 120 lessons have been recast as teaching units: a learning objective, core concept, two explanatory sections, a worked comparison, a visible explanation of why it works, context and exceptions, and a takeaway. The content is visible immediately; sources and related catalogue pieces are in the expandable review. No new quizzes, lesson IDs, or images.
- Corrected or qualified suit construction, dress-code/historical conventions, style-school distinctions, formal footwear and seasonal tailoring. Context-dependent recommendations are separated from technical definitions and dress codes.
- 107 distinct source entries have been directly retrieved and read for their specified scopes (76 from v159-v162; 22 for Batch 6; 9 teaching-depth additions); all recorded direct checks returned HTTP 200. Legacy v158 lessons receive specific source scopes and catalogue links without replacing their IDs or removing original notes. These sources support particular claims, not automatic certification of every sentence.
- Browser test: 120/120 complete teaching units, 177–268 words of visible teaching content per lesson (average 228 using whitespace tokenisation), 256 rendered source links, original image URLs identical, 0 runtime errors. Tested navigation, pre-existing reading progress, saved wardrobe and looks, catalogue links, main destinations, service-worker/offline behaviour, and responsive layout at 414×896 and 375×812 CSS px in Chromium. The device dimensions simulate iPhone screens, not a physical device or Safari.
- The Styling Engine knowledge audit and cross-catalogue/final source-quality audit remain separate stages.
