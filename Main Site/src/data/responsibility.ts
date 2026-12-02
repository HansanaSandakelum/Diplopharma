import type { DownloadLink, ResponsibilityPillar } from '@/types/content'

// TODO: confirm with Diplopharma — metrics and report links are placeholders.

export const responsibilityHero = {
  eyebrow: 'Sustainability & Responsibility',
  title: 'Better health should create a better future.',
  body: 'How we discover, make and deliver medicines matters as much as what we make. These are the commitments we hold ourselves to.',
}

export const pillars: ResponsibilityPillar[] = [
  {
    id: 'access',
    icon: 'handHeart',
    title: 'Access to Medicine',
    body: 'Making our medicines available and affordable for the people who need them.',
    art: 'capsule',
    points: [
      'Tiered pricing by country income level',
      'Donation and access programs',
      'Local manufacturing partnerships',
    ],
  },
  {
    id: 'environment',
    icon: 'leaf',
    title: 'Environment',
    body: 'Reducing the footprint of our labs, plants and supply chain.',
    art: 'bubbles',
    points: [
      'Science-based carbon targets',
      'Water stewardship at every site',
      'Greener chemistry in development',
    ],
  },
  {
    id: 'ethics',
    icon: 'shield',
    title: 'Ethics & Compliance',
    body: 'Doing business with integrity, transparency and respect.',
    art: 'petri',
    points: [
      'Published code of conduct',
      'Independent speak-up line',
      'Responsible marketing standards',
    ],
  },
  {
    id: 'equity',
    icon: 'users',
    title: 'Health Equity',
    body: 'Closing gaps in who is studied, diagnosed and treated.',
    art: 'molecule',
    points: [
      'Diverse clinical trial populations',
      'Community health partnerships',
      'Inclusive patient materials',
    ],
  },
]

export const reports: DownloadLink[] = [
  {
    label: 'Sustainability Report [YEAR]',
    meta: 'PDF · placeholder',
    href: '/documents/sustainability-report.pdf',
  },
  {
    label: 'Access to Medicine Strategy',
    meta: 'PDF · placeholder',
    href: '/documents/access-strategy.pdf',
  },
  {
    label: 'Environmental Data Supplement',
    meta: 'PDF · placeholder',
    href: '/documents/environmental-data.pdf',
  },
  {
    label: 'Supplier Code of Conduct',
    meta: 'PDF · placeholder',
    href: '/documents/supplier-code.pdf',
  },
]
