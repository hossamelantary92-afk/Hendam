# Hendam fragrance release — 10 December 2026

## Scope and verification
- Original catalog IDs: 184 international + 100 Arabian = 284; 75 existing alternative pairs retained. No storage keys or saved collections migrated or deleted.
- Dynamic SVG/CSS pyramid uses explicitly labelled stages only. Unordered or conflicting source notes remain separate. Missing stages are labelled.
- Shared note atlas: 107 described entries and 59 image mappings, cropped from existing family imagery in CSS. The raw catalog index also contains other named notes/accords; these may have neither descriptions nor ingredient photos, deliberately no unrelated substitution.
- Comparison uses exact canonical IDs, shows stages, differences and recorded reference price/volume; no scent similarity percentage.
- Explorer filters required and excluded declared notes, origin, family, tier, weather, occasion, concentration and budget. Absence from a declaration is not proof of absence in the formula.
- PNG export is rendered with Canvas, a same-origin icon and optional same-origin bottle image. The catalog's bottle image map is empty, so no fabricated bottle images are exported. Local Arabic/Latin font plus download and supported file share fallback.
- Data batches 39–45 reviewed 37 records. 98 Arabian records have all three stages structurally represented, including partial/conflicting evidence explicitly noted. Deraah Link Green and Heaven remain unordered because their official labels are inconsistent. Mercedes-Benz Intense remains unordered because the official page lists three featured notes without stages. Detailed prior and new references are in `scentReviewMeta`.
- Run `node tests/fragrance.test.cjs`. The test covers all detail renderers, aliases, note match logic, exclusions, price budget, comparison, alternatives, source status, asset references and preservation of existing storage values. Native Canvas sample export verified on five complete/partial/unordered/dense profiles. Actual iPhone/Safari device test remains outstanding.
- Service worker cache updated without touching personal localStorage.
- Vercel project domain registered: hendam-kappa.vercel.app. hendam.vercel.app was observed serving an unrelated tailoring business. No attempt made to take over that domain.
- Vercel allowed phases 1–2 to deploy. Production deployments of later commits were blocked by daily free-plan deployment limit (402, retry after 24 hours). No billing or security settings changed. Verify latest commit deployment after the limit resets.
