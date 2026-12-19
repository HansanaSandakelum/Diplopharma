# Product page spec (Seed-style), for src/pages/Products/ProductPage.tsx

Visual reference: docs/product-page-reference.html (a design mock; it uses a template syntax with {{ }} holes, so read it for layout, spacing, sizes and colours only, not as code to copy).

## Rules
- Keep the site's existing Header and Footer. Do not add a second nav.
- Use our theme tokens only (src/styles/theme.css): dark blue = brand-900 (#1b4063) / ink, mid = brand-700, light panels = tint / brand-50 / brand-100, accent badge = aqua-300, page ground = canvas. Rounded cards (24–32px radius), pill buttons, big light-weight headings (font-weight 500).
- Every section hides when its data is missing. Never invent reviews, ratings, prices, timelines or claims.
- "Cosmetic" = areas dry-sensitive-skin, acne-scalp, sun-even-tone. Others = medicines (stage "development"): no Buy button, show "Coming soon" + the portfolio disclaimer.
- Respect prefers-reduced-motion for every animation. Use existing components (Container, Seo, Media, Button, Badge, Accordion, Reveal) where they fit.
- Mobile: every two-column block stacks; tables scroll sideways.

## New optional fields on PipelineProgram (src/types/content.ts)
- ingredientDetails: { name: string; amount?: string; note?: string }[]
- routine: { label: string; title: string; text: string }[]
- pairsWith: string (slug of another product)
- bannerHeading: string
- benefitTiles: { title: string; text: string }[] (max 4)

## Sections, top to bottom
1. **Hero (two columns).** Left (wider): one large rounded image (images[0], or videoUrl if present), and under it a 2×2 grid of images[1..4]. Right, sticky on desktop: small outlined pill with the short form (e.g. "BP") + product name; star row only if reviews exist, else "No reviews yet"; description (fallback summary); price + aqua badge "Made in Sri Lanka"; one line about sizes; big dark pill Buy button (buyUrl, new tab) or "Coming soon" for medicines; small line "Made in our ISO 22716 certified unit in Mawanella." (cosmetic only); accordion "Benefits" (highlights as bullets, open by default); accordion "Formulation" (formula.body or ingredients); "Pairs well with" card for pairsWith (image, name, short line, outlined "View" pill linking to its page).
2. **Photo banner.** Full-width rounded block with bannerVideo (muted, looping) or a brand image, dark-blue overlay for contrast, big white headline (bannerHeading), and a frosted glass panel at the bottom with benefitTiles (icon, title, text) in 4 columns.
3. **Formula block.** Two cards side by side: left a tall rounded image card (formula.image), right a wide dark-blue card with formula.heading, formula.body, a "Learn more →" link, and the explainer image with its labels.
4. **Routine + how to use.** Centred big heading "The {name} routine", then two columns: left a vertical timeline of routine items (dark pill label + title + text; later items lighter), and below it a light "How to use" card (howToUse). Right: a collage of a large rounded video/image (videoUrl or images) on top, then a square image and a circle image.
5. **Ingredients.** Heading left + "View ingredients →" link right. Two columns: left a large product/ingredient image; right an accordion list of ingredientDetails (name, amount in small caps on the right, + / −, note when open). Under it a 3-column grid of round outlined badges: quality marks (ISO 22716, ISO 9001:2015, SLSI GMP for cosmetic products) and freeOf items.
6. **Comparison.** Full-width dark-blue band: big heading on the left, glassy rounded table on the right with a highlighted first column (comparison data). Hide if no comparison.
7. **Sizes.** Heading "Choose the size that suits you." and one rounded card per sizes item: image on the left, name, short line with price, dark pill "Buy" link.
8. **Standards.** Light band: heading + one line on the left; three white tiles with an icon and a short line (ISO 22716, ISO 9001:2015, SLSI GMP) for cosmetic products; for medicines use: designed around WHO GMP principles, QMS aligned to ICH Q10 and ISO 9001, released only after NMRA registration.
9. **FAQ.** Two columns: "Questions? / We're here to help." on the left, accordion of faqs on the right (first open).
10. **Reviews.** Centred "Customer Reviews": average + stars + 5-to-1 bar breakdown computed from reviews, then review cards. With no reviews: a dashed empty-state box "Real customer reviews will appear here once people share them."
11. **Floating buy bar.** Sticky at the bottom right on scroll: small round product image, name, white pill "Buy Now" (buyUrl). Cosmetic products with buyUrl only.

## Sample data for Moly (fill in src/data/pipeline.ts, slug moly-aqueous-cream)
Real facts only; the rest left empty until the pack details arrive.
- description: "An everyday aqueous cream for dry skin, made to the British Pharmacopoeia standard. Simple care for the whole family, made in Sri Lanka."
- highlights: Everyday moisture for dry skin · Smooth cream that spreads easily · For adults and children · Made to the BP aqueous cream standard
- bannerHeading: "Feel the comfort of skin that's cared for every day."
- benefitTiles: Everyday moisture / For the whole family / BP standard / Made in Mawanella (texts as in the reference)
- formula: heading "Simple formula. A standard you can trust.", body "Aqueous Cream BP is a smooth emulsion of oil and water. It leaves a light layer on the skin that helps keep it comfortable."
- routine: Morning / After bathing / Night / Every day (as in the reference)
- sizes: "Moly 100 g jar", "Moly-XL 500 g pump" (no buyUrl yet)
- comparison: rows Size, Pack, Aqueous Cream BP, Made in our ISO 22716 unit; Moly vs Moly-XL
- faqs: "Where is Moly made?" → "In our ISO 22716 and ISO 9001:2015 certified cosmetics unit in Mawanella, Sri Lanka."
- pairsWith: the Norish product's slug
- Leave price, buyUrl, ingredientDetails, howToUse, images, reviews empty.
