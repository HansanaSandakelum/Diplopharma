import { offices, site, socialLinks } from '@/data/site'
import type { Insight, Job } from '@/types/content'
import { env } from './env'

export const absoluteUrl = (path = '/'): string =>
  path.startsWith('http') ? path : `${env.siteUrl}${path.startsWith('/') ? path : `/${path}`}`

export function organizationJsonLd() {
  const hq = offices[0]
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    url: env.siteUrl,
    logo: absoluteUrl(site.logoPath),
    description: site.description,
    email: site.email,
    address: hq ? { '@type': 'PostalAddress', streetAddress: hq.address.join(', ') } : undefined,
    sameAs: socialLinks.map((link) => link.href),
  }
}

export function articleJsonLd(article: Insight) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    author: { '@type': 'Organization', name: article.author },
    publisher: { '@type': 'Organization', name: site.name, logo: absoluteUrl(site.logoPath) },
    image: article.image.src ? absoluteUrl(article.image.src) : absoluteUrl(site.ogImage),
    mainEntityOfPage: absoluteUrl(`/news/${article.slug}`),
  }
}

export function jobPostingJsonLd(job: Job) {
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: [job.summary, ...job.responsibilities, ...job.requirements].join(' '),
    datePosted: job.posted,
    employmentType: job.type.toUpperCase().replace('-', '_'),
    hiringOrganization: { '@type': 'Organization', name: site.name, sameAs: env.siteUrl },
    jobLocation: {
      '@type': 'Place',
      address: { '@type': 'PostalAddress', addressLocality: job.location },
    },
    directApply: false,
    url: absoluteUrl(`/careers/${job.slug}`),
  }
}
