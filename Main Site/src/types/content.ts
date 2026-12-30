import type { IconName } from '@/lib/icons'

/** Names of the built-in glass illustrations used when no photo/render file exists yet. */
export type ArtName = 'molecule' | 'capsule' | 'petri' | 'dna' | 'bubbles' | 'sphere' | 'cells'

/**
 * An image slot. `src` stays `null` until a real file is dropped into
 * `public/images/`; the layout then shows a soft branded placeholder instead.
 */
export interface ImageRef {
  /** WebP/JPEG path under /public, e.g. "/images/hero-lab.webp" */
  src: string | null
  /** Optional AVIF version of the same image */
  avif?: string
  alt: string
  /** What the final photo/render should show — printed on the placeholder. */
  hint: string
  art?: ArtName
  width?: number
  height?: number
}

export interface NavItem {
  label: string
  to: string
}

export interface Stat {
  value: number
  suffix?: string
  prefix?: string
  label: string
}

export interface IconItem {
  icon: IconName
  title: string
  body: string
}

export type TherapeuticAreaSlug =
  | 'dermatology'
  | 'anti-infectives-antiseptics'
  | 'respiratory-allergy'
  | 'digestive-health'
  | 'pain-fever'
  | 'oral-care'
  | 'nutraceuticals'
  | 'oral-anti-infectives'

export interface TherapeuticArea {
  slug: TherapeuticAreaSlug
  title: string
  short: string
  heading: string
  body: string
  overview: string[]
  subTopics: { title: string; body: string; detail?: string; tags?: string[]; note?: string }[]
  icon: IconName
  /** % position of the hotspot on the body-map illustration */
  hotspot: { x: number; y: number }
  hotspotLabel: string
  image: ImageRef
  art: ArtName
  /** Leaves the area out of every list; its own page and product badges still work. */
  hidden?: boolean
}

export type Phase = 'development' | 'registration' | 'available'

export interface PipelineProgram {
  code: string
  name?: string
  modality: string
  indication: string
  area: TherapeuticAreaSlug
  /** Other areas whose page also lists this product. */
  alsoIn?: TherapeuticAreaSlug[]
  category?: string
  phase: Phase
  partner?: string
  summary: string
}

export interface Story {
  slug: string
  name: string
  title: string
  caption: string
  duration: string
  quote: string
  image: ImageRef
  /** MP4/HLS URL or YouTube/Vimeo embed URL. Empty until the film is produced. */
  videoUrl?: string
}

export type InsightCategory = 'Science' | 'Company' | 'Patients' | 'Responsibility' | 'Partnerships'

/** A piece of a paragraph or list item that is bold, a link, or both. */
export interface InlineText {
  text: string
  bold?: boolean
  href?: string
}

/** Plain text, or a list of plain and formatted pieces shown one after another. */
export type RichText = string | (string | InlineText)[]

export type ArticleBlock =
  | { type: 'p'; text: RichText }
  | { type: 'h2'; text: string }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'ul'; items: RichText[] }

export interface Insight {
  slug: string
  title: string
  excerpt: string
  category: InsightCategory
  date: string // ISO yyyy-mm-dd
  author: string
  image: ImageRef
  areas?: TherapeuticAreaSlug[]
  featured?: boolean
  body: ArticleBlock[]
  /** Numbered list of links after the article. */
  sources?: { label: string; href: string }[]
  /** Closing note after the sources, e.g. a medical disclaimer. */
  note?: string
}

export interface Faq {
  question: string
  answer: string
}

export type EmploymentType = 'Full-time' | 'Part-time' | 'Contract' | 'Internship'

export interface Job {
  slug: string
  title: string
  department: string
  location: string
  type: EmploymentType
  posted: string // ISO
  summary: string
  responsibilities: string[]
  requirements: string[]
  applyUrl: string
}

export interface Leader {
  name: string
  /** Board of Directors, Board Advisor & Consultants, or Key Management Team */
  group: 'board' | 'advisors' | 'management'
  role: string
  bio: string[]
  image: ImageRef
  /** Opening statement, shown as a highlighted quote at the top of the full message */
  quote?: string
  /** Company line under the sign-off at the end of the full message */
  company?: string
  /** Short experience / focus line shown at the top of a profile */
  tagline?: string
  /** Board and company positions, listed beside the photo in the profile */
  positions?: { company: string; detail: string }[]
  expertise?: string[]
  education?: string
}

export interface Office {
  name: string
  kind: 'Headquarters' | 'Research' | 'Manufacturing' | 'Commercial office'
  address: string[]
  landline?: string
  phone?: string
  email?: string
  /** For the embedded map: [lat, lon] */
  coords?: [number, number]
}

export interface Milestone {
  year: string
  title: string
  body: string
}

export interface ResponsibilityPillar {
  id: string
  icon: IconName
  title: string
  body: string
  art: ArtName
  points?: string[]
}

export interface DownloadLink {
  label: string
  meta: string
  href: string
}

export interface LegalDoc {
  slug: 'privacy' | 'terms' | 'cookies' | 'accessibility'
  title: string
  updated: string
  intro: string
  sections: { heading: string; body: string[] }[]
}
