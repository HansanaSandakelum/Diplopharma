import type { IconName } from '@/lib/icons'
import { therapeuticAreas } from '@/data/therapeuticAreas'
import type { ArtName, ImageRef, Phase } from '@/types/content'

export interface CosmeticGroup {
  slug: string
  title: string
  short: string
  icon: IconName
  image: ImageRef
}

export type CosmeticPhase = Phase | 'out-of-stock'

/** Steps of the stage bar in the cosmetic products table, in order. */
export const cosmeticPhases: { id: CosmeticPhase; label: string; short: string }[] = [
  { id: 'development', label: 'Development', short: 'Dev.' },
  { id: 'registration', label: 'Registration', short: 'Reg.' },
  { id: 'out-of-stock', label: 'Out of stock', short: 'Out of Stock' },
  { id: 'available', label: 'Available', short: 'Avail.' },
]

export interface CosmeticProduct {
  category: string
  name: string
  form: string
  /** Strength and pack size */
  pack: string
  phase: CosmeticPhase
  summary: string
}

/** A group with its own detail page. Groups without these fields have no page yet. */
export interface CosmeticGroupPage extends CosmeticGroup {
  heading: string
  body: string
  art: ArtName
  overview: string[]
  subTopics: { title: string; detail: string; tags?: string[]; note?: string }[]
  products: CosmeticProduct[]
}

export const cosmeticGroups: (CosmeticGroup | CosmeticGroupPage)[] = [
  {
    slug: 'daily-moisture-dry-skin',
    title: 'Daily Moisture & Dry Skin',
    short: 'Creams and gel creams that keep dry skin soft and hydrated.',
    icon: 'droplets',
    image: { src: null, alt: '', hint: 'Moisturising cream', art: 'bubbles' },
    heading: 'Soft, comfortable skin, every day.',
    body: 'Dry skin needs simple care, used often. This range brings together moisturising creams, light gel creams and gentle bath care.',
    art: 'bubbles',
    overview: [
      'Dry skin can feel tight, rough or flaky, and it often needs moisture more than once a day.',
      'Our story started with a focused skin care range developed with dermatologists, healthcare professionals and hospital pharmacists.',
      'These products are made in our cosmetics unit in Mawanella, certified to ISO 9001:2015 and cosmetic GMP (ISO 22716).',
    ],
    subTopics: [
      {
        title: 'Everyday creams',
        detail:
          'Aqueous Cream BP in a 100 g tube and a 500 g pump, to moisturise or to use in place of soap.',
        tags: ['Face and body', 'Soap substitute'],
        note: 'Choose the pump for whole-body use.',
      },
      {
        title: 'Light gel creams',
        detail: 'Gel creams that feel light on the skin while they add moisture.',
        tags: ['Dry skin', 'Combination skin'],
        note: 'A good choice if rich creams feel heavy.',
      },
      {
        title: 'Glycerin care',
        detail:
          'A gel cream with 15% glycerin, an ingredient that draws water into the outer layer of the skin.',
        tags: ['Glycerin 15%', 'Dry skin'],
        note: 'Apply to slightly damp skin.',
      },
      {
        title: 'Bath and wash',
        detail:
          'A moisturising bath additive and a hydrating soap bar for washing without the tight feeling.',
        tags: ['Bath additive', 'Soap bar'],
        note: 'Follow with a moisturiser after washing.',
      },
    ],
    products: [
      {
        category: 'Creams',
        name: 'Moly',
        form: 'Aqueous Cream BP',
        pack: '100 g',
        phase: 'available',
        summary: 'Moisturising cream and soap substitute.',
      },
      {
        category: 'Creams',
        name: 'Moly-XL',
        form: 'Aqueous Cream BP',
        pack: '500 g pump',
        phase: 'available',
        summary: 'The same care in a larger pack for daily use.',
      },
      {
        category: 'Gel creams',
        name: 'Norish',
        form: 'Gel cream',
        pack: '225 g',
        phase: 'available',
        summary: 'Lightweight hydration for dry and combination skin.',
      },
      {
        category: 'Gel creams',
        name: 'Meusi',
        form: 'Gel cream',
        pack: 'Glycerin 15% · 100 g',
        phase: 'available',
        summary: 'Glycerin care that supports the skin barrier.',
      },
      {
        category: 'Gel creams',
        name: 'Atompic',
        form: 'Gel cream',
        pack: '225 g',
        phase: 'available',
        summary: 'Deep moisturiser for very dry skin.',
      },
      {
        category: 'Bath & soap',
        name: 'Joell',
        form: 'Bath additive',
        pack: '215 ml',
        phase: 'available',
        summary: 'Water-dispersible oil for dry skin.',
      },
      {
        category: 'Bath & soap',
        name: 'Olivo',
        form: 'Soap',
        pack: '110 g',
        phase: 'available',
        summary: 'Hydrating soap bar for dry skin.',
      },
    ],
  },
  {
    slug: 'rough-cracked-skin',
    title: 'Rough & Cracked Skin',
    short: 'Urea creams that soften rough hands, heels and elbows.',
    icon: 'handHeart',
    image: { src: null, alt: '', hint: 'Urea cream on hands', art: 'cells' },
  },
  {
    slug: 'oily-acne-prone-skin',
    title: 'Oily & Acne-Prone Skin',
    short: 'Cleansers that wash away excess oil and leave skin feeling fresh.',
    icon: 'sparkles',
    image: { src: null, alt: '', hint: 'Facial cleanser', art: 'sphere' },
  },
  {
    slug: 'scalp-hair',
    title: 'Scalp & Hair',
    short: 'Shampoos for a clean, fresh scalp.',
    icon: 'leaf',
    image: { src: null, alt: '', hint: 'Shampoo', art: 'molecule' },
  },
  {
    slug: 'even-tone-sun-care',
    title: 'Even Tone & Sun Care',
    short: 'Care for a more even-looking tone, and daily SPF 50+ protection.',
    icon: 'sun',
    image: { src: null, alt: '', hint: 'Sunscreen', art: 'sphere' },
  },
  {
    slug: 'baby-care',
    title: 'Baby Care',
    short: 'Gentle everyday care for delicate baby skin.',
    icon: 'baby',
    image: { src: null, alt: '', hint: 'Baby care products', art: 'bubbles' },
  },
]

/** The group behind a detail page, or undefined while the group has no page content. */
export const getCosmeticPage = (slug: string): CosmeticGroupPage | undefined =>
  cosmeticGroups.find((g): g is CosmeticGroupPage => g.slug === slug && 'overview' in g)

export interface CosmeticCard extends CosmeticGroup {
  to: string
}

/** Cosmetic groups that take the place of a therapeutic area card: area slug → group slug. */
const replacedAreas: Record<string, string> = {
  dermatology: 'daily-moisture-dry-skin',
}

/** Cards on the Cosmetic page, also used for "Explore other areas" on the group pages. */
export const cosmeticCards: CosmeticCard[] = therapeuticAreas.map((area) => {
  const group = cosmeticGroups.find((g) => g.slug === replacedAreas[area.slug])
  const { slug, title, short, icon, image } = group ?? area
  const to = group ? `/therapeutic-areas/cosmetic/${slug}` : `/therapeutic-areas/${slug}`
  return { slug, title, short, icon, image, to }
})
