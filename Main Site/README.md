# Diplopharma — corporate website

The official corporate site for Diplopharma, built with React 19, TypeScript, Vite, Tailwind CSS v4, Motion and React Router v7. It is a static single-page app with no backend. All copy lives in typed data files, so it can be moved to a headless CMS later without touching components.

> **Content status:** every company fact, number, name, pipeline entry and legal text is **placeholder**. Each one is marked `// TODO: confirm with Diplopharma` in `src/data/`. See [Before launch](#before-launch).

## Getting started

Requires Node.js 22.13+ (or 20.19+).

```bash
npm i            # install
npm run dev      # dev server at http://localhost:5173
npm run build    # sitemap + type-check + production build → dist/
npm run preview  # serve the production build locally
```

Other scripts: `npm run typecheck`, `npm run lint`, `npm run format`, `npm run sitemap`.

## Environment variables

Copy `.env.example` to `.env` and fill in:

| Variable | Purpose |
| --- | --- |
| `VITE_FORM_ENDPOINT` | URL that receives form POSTs as JSON (Formspree, a Netlify/Vercel function, etc.). If empty, forms simulate success, which is useful in development. |
| `VITE_SITE_URL` | Public origin, e.g. `https://www.diplopharma.com`. Used for canonical URLs, Open Graph, JSON-LD, `sitemap.xml` and `robots.txt`. |
| `VITE_GA_ID` | Google Analytics 4 ID. Loaded **only** after a visitor accepts analytics cookies. |

## Project structure

```
src/
  app/          router.tsx (lazy routes), RootLayout.tsx (header, footer, page transitions), providers.tsx (Helmet, MotionConfig, Lenis, toasts)
  pages/        one folder per route; each page is its own lazily loaded chunk
  components/
    layout/     Header, MobileMenu, Footer, Container, Section/SectionHeader, PageHero, Seo, CookieBanner, SkipLink, Logo
    ui/         Button, IconChip, Card, Badge, Eyebrow, Accordion, Dialog, Field/Input/Select/Textarea, Toast, Media
    motion/     Reveal, Stagger, SplitHeading, MegaWord, CountUp, Float, Parallax, DrawLine, Marquee
    sections/   page sections (HomeHero, ValuesWave, StatsBand, BodyMap, GlobeImpact, PipelineTable, StoriesCarousel, …)
    art/        vector glass illustrations, BodyFigure, Globe (canvas), DotField (canvas), EcgLine
    forms/      PartnerForm, ContactForm, NewsletterForm (React Hook Form + Zod)
  data/         all content: site, stats, therapeuticAreas, pipeline, stories, insights, faqs, jobs, leadership, page copy, legal
  hooks/        useScrollDirection, useReducedMotion, useMediaQuery, useLenis
  lib/          cn(), icons registry, motion presets, seo (JSON-LD), consent, forms, formatters, env
  styles/       theme.css (design tokens via @theme), globals.css
  types/        content.ts (TherapeuticArea, PipelineProgram, Story, Insight, Job, …)
scripts/        generate-sitemap.ts (writes public/sitemap.xml and robots.txt)
```

## Editing content

All copy is in `src/data/*.ts` and typed by `src/types/content.ts`. Components contain only UI labels.

- **Headings with line breaks:** use `\n` in a heading string to choose where it breaks on wide screens.
- **Icons:** refer to icons by name (`'brain'`, `'heartPulse'`, …). The available names are listed in `src/lib/icons.ts`; to add one, import it from `lucide-react` there.
- **Pipeline:** edit `src/data/pipeline.ts` and set the "as of" date in `disclaimers.pipelineDate` (`src/data/site.ts`).
- **Body map hotspots:** `hotspot: { x, y }` in `therapeuticAreas.ts` is a percentage position on the anatomy figure.
- **News, jobs and therapeutic areas** create their own pages and sitemap entries automatically.

## Images

Every image slot is an `ImageRef` (`{ src, avif?, alt, hint, width?, height? }`). While `src` is `null`, the slot shows a soft blue glass placeholder labelled with the `hint`, so layouts never break.

To add a real image, put it in `public/images/` and set `src: '/images/hero-lab.webp'` (plus `avif` if you have one) in the data file. See `public/images/README.md` for the suggested file names. AI prompts for the 3D glass renders are in Appendix A of the brief.

## Design system

Tokens are in `src/styles/theme.css` (light-blue brand scale, neutrals, fonts, fluid type scale, shadows, easing). Tailwind generates utilities from them: `bg-brand-500`, `text-ink`, `text-h1`, `shadow-card`, `ease-out-quint`, and so on.

- `--color-muted` is `#66768A`, slightly darker than the brief's `#7A8899`, so small caption text passes WCAG AA on the tinted backgrounds.
- Fonts are self-hosted through Fontsource: Unbounded (display) and Inter (body).

## Motion and accessibility

- Everything is wrapped in `<MotionConfig reducedMotion="user">`. With *reduce motion* switched on, Lenis smooth scrolling, parallax, floating objects, count-ups, the pinned timeline and the canvas animations all turn off.
- Skip link, visible focus rings, one `h1` per page, keyboard-operable body map (Radix Tabs plus hotspot buttons), and an accordion pipeline table.
- The body map's auto-advancing sub-topics pause on hover or focus and have a pause button.

## Compliance features

Footer medical disclaimer, pipeline disclaimer, an adverse-event / pharmacovigilance block (footer link to `/contact#safety`), a cookie banner (Accept / Reject / Preferences, re-openable from the footer), legal pages, and an `/hcp` stub behind a self-declaration modal (excluded from indexing).

## Deployment

The site is a static SPA, so every route must rewrite to `index.html`. Both configs are included:

- **Netlify:** `netlify.toml` (build `npm run build`, publish `dist`, SPA redirect).
- **Vercel:** `vercel.json` (SPA rewrite). Framework preset: Vite.

Set `VITE_SITE_URL` (and the other variables) in the host's environment settings before building, so the sitemap and canonical URLs use the production domain.

For the best SEO, consider pre-rendering the static routes later (for example with React Router's framework-mode `prerender`).

## Before launch

- [ ] Real logo SVG and favicon (`src/components/layout/Logo.tsx`, `public/favicon.svg`) and a 1200×630 `public/images/og-default.jpg`
- [ ] Company facts and stats (`site.ts`, `stats.ts`)
- [ ] Therapeutic areas Diplopharma actually works in
- [ ] Real pipeline data, or remove the Pipeline page
- [ ] Leadership names, photos and bios
- [ ] Office addresses, phones, emails and the pharmacovigilance contact
- [ ] Certifications (GMP / ISO / WHO-GMP logos)
- [ ] Social links and the careers ATS URL
- [ ] Report PDFs and code of conduct in `public/documents/`
- [ ] Legal pages reviewed by Diplopharma's legal and regulatory teams
- [ ] Photography and 3D renders in `public/images/`
