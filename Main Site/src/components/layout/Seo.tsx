import { Helmet } from 'react-helmet-async'
import { site } from '@/data/site'
import { absoluteUrl } from '@/lib/seo'

interface SeoProps {
  title?: string
  description?: string
  path: string
  image?: string | null
  type?: 'website' | 'article'
  jsonLd?: object | object[]
  noindex?: boolean
}

/** Per-page <title>, meta description, canonical, Open Graph, Twitter and JSON-LD. */
export function Seo({
  title,
  description = site.description,
  path,
  image,
  type = 'website',
  jsonLd,
  noindex,
}: SeoProps) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} — ${site.tagline}`
  const url = absoluteUrl(path)
  const ogImage = absoluteUrl(image ?? site.ogImage)
  const blocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []

  return (
    <Helmet prioritizeSeoTags>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:site_name" content={site.name} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      {blocks.map((block, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(block)}
        </script>
      ))}
    </Helmet>
  )
}
