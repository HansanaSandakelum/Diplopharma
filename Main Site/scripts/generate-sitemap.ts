/**
 * Generates public/sitemap.xml and public/robots.txt from the static routes and
 * the content in src/data. Runs automatically before `npm run build`.
 *
 *   VITE_SITE_URL=https://www.diplopharma.com npm run sitemap
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { cosmeticGroups } from '../src/data/cosmetics'
import { insights } from '../src/data/insights'
import { jobs } from '../src/data/jobs'
import { therapeuticAreas } from '../src/data/therapeuticAreas'

function readEnvSiteUrl(): string {
  if (process.env.VITE_SITE_URL) return process.env.VITE_SITE_URL
  for (const file of ['.env.production.local', '.env.production', '.env.local', '.env']) {
    const path = resolve(file)
    if (!existsSync(path)) continue
    const match = readFileSync(path, 'utf8').match(/^VITE_SITE_URL=(.+)$/m)
    if (match?.[1]?.trim()) return match[1].trim()
  }
  return 'https://www.diplopharma.com'
}

const site = readEnvSiteUrl().replace(/\/+$/, '')
const today = new Date().toISOString().slice(0, 10)

type Entry = { path: string; lastmod?: string; priority: number }

const staticRoutes: Entry[] = [
  { path: '/', priority: 1 },
  { path: '/science', priority: 0.9 },
  { path: '/therapeutic-areas', priority: 0.9 },
  { path: '/therapeutic-areas/cosmetic', priority: 0.8 },
  { path: '/therapeutic-areas/pharmaceutical', priority: 0.8 },
  { path: '/pipeline', priority: 0.9 },
  { path: '/pipeline/cosmetic', priority: 0.8 },
  { path: '/about', priority: 0.8 },
  { path: '/responsibility', priority: 0.7 },
  { path: '/careers', priority: 0.7 },
  { path: '/news', priority: 0.7 },
  { path: '/patients', priority: 0.6 },
  { path: '/partner', priority: 0.6 },
  { path: '/contact', priority: 0.6 },
  { path: '/privacy', priority: 0.2 },
  { path: '/terms', priority: 0.2 },
  { path: '/cookies', priority: 0.2 },
  { path: '/accessibility', priority: 0.2 },
]

const entries: Entry[] = [
  ...staticRoutes,
  ...therapeuticAreas.map((a) => ({ path: `/therapeutic-areas/${a.slug}`, priority: 0.8 })),
  // Only groups with page content; the others have no page yet.
  ...cosmeticGroups
    .filter((g) => 'overview' in g)
    .map((g) => ({ path: `/therapeutic-areas/cosmetic/${g.slug}`, priority: 0.7 })),
  ...insights.map((i) => ({ path: `/news/${i.slug}`, lastmod: i.date, priority: 0.6 })),
  ...jobs.map((j) => ({ path: `/careers/${j.slug}`, lastmod: j.posted, priority: 0.5 })),
]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <url>
    <loc>${site}${e.path}</loc>
    <lastmod>${e.lastmod ?? today}</lastmod>
    <priority>${e.priority.toFixed(1)}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`

const robots = `User-agent: *
Allow: /
Disallow: /hcp

Sitemap: ${site}/sitemap.xml
`

writeFileSync(resolve('public/sitemap.xml'), xml)
writeFileSync(resolve('public/robots.txt'), robots)
console.log(`sitemap.xml: ${entries.length} URLs for ${site}`)
