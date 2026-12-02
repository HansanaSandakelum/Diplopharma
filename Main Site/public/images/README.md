# Images

Drop final photography and 3D renders here, then point the matching `image.src`
(and optional `image.avif`) at them in `src/data/*.ts`. Until a `src` is set, the
site shows a branded glass placeholder, so nothing breaks while assets are pending.

Suggested file names (see Appendix A of the brief for the render prompts):

| File | Used in |
| --- | --- |
| `hero-lab.webp` / `.avif` | Home hero (`src/data/home.ts` → `homeHero.image`) |
| `microscope-scientist.webp` | Home R&D intro (`rdIntro.image`) |
| `cta-cells.webp` | Final CTA banner (`finalCta.image`) |
| `team-science.webp` | Science → People (`src/data/science.ts` → `peopleScience.image`) |
| `area-<slug>.webp` | Therapeutic area cards (`src/data/therapeuticAreas.ts`) |
| `story-<name>.webp` | Patient story cards (`src/data/stories.ts`) |
| `leader-<name>.webp` | Leadership grid (`src/data/leadership.ts`) |
| `news-<slug>.webp` | Article images (`src/data/insights.ts`) |
| `og-default.jpg` (1200×630) | Default social share image (`src/data/site.ts`) |

Export at 2× the displayed size, compress (Squoosh or `sharp`), and always set
`width`/`height` on the `ImageRef` to avoid layout shift.
