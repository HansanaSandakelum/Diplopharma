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

export type CosmeticPhase = Phase

/** Steps of the stage bar in the cosmetic products table, in order. */
export const cosmeticPhases: { id: CosmeticPhase; label: string; short: string }[] = [
  { id: 'development', label: 'Development', short: 'Dev.' },
  { id: 'registration', label: 'Registration', short: 'Reg.' },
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

// Products that belong to two groups: written once here, so both groups stay the same.
const joell: CosmeticProduct = {
  category: 'Bath & soap',
  name: 'Joell',
  form: 'Bath additive',
  pack: '215 ml',
  phase: 'available',
  summary: 'Water-dispersible oil for dry skin.',
}

const olivo: CosmeticProduct = {
  category: 'Bath & soap',
  name: 'Olivo',
  form: 'Soap',
  pack: '110 g',
  phase: 'available',
  summary: 'Hydrating soap bar for dry skin.',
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
      joell,
      olivo,
    ],
  },
  {
    slug: 'rough-cracked-skin',
    title: 'Rough & Cracked Skin',
    short: 'Urea creams that soften rough hands, heels and elbows.',
    icon: 'handHeart',
    image: { src: null, alt: '', hint: 'Urea cream on hands', art: 'cells' },
    heading: 'Smoother hands, heels and elbows.',
    body: 'Hands, heels and elbows work hard, and the skin there can turn thick and dry. These creams use urea to soften rough skin and help it hold moisture.',
    art: 'cells',
    overview: [
      'Skin that is rubbed, pressed or washed often can become hard, rough and cracked.',
      'Urea helps the outer layer of the skin hold water. Lactic acid helps loosen dry, dead skin cells, so the surface feels smoother.',
      'These creams are made in our cosmetics unit in Mawanella, certified to ISO 9001:2015 and cosmetic GMP (ISO 22716).',
    ],
    subTopics: [
      {
        title: 'Rough, dry patches',
        detail: 'Drico 5 combines 5% urea with 10% lactic acid to smooth hard, rough skin.',
        tags: ['Urea 5%', 'Lactic acid 10%'],
        note: 'Use sun protection on areas exposed to the sun.',
      },
      {
        title: 'Hands, heels and elbows',
        detail: 'Drico 10 has more urea, 10%, with 2% lactic acid, for the driest areas.',
        tags: ['Urea 10%', 'Lactic acid 2%'],
        note: 'Massage in until absorbed.',
      },
      {
        title: 'Foot care',
        detail:
          'Kaplon is a 25% urea foot cream in a pump bottle that softens dry, cracked skin on the feet.',
        tags: ['Urea 25%', 'Feet'],
        note: 'Ask a doctor first about foot wounds or ongoing foot problems.',
      },
      {
        title: 'A simple routine',
        detail: 'Wash, pat dry and apply a thin layer. Regular use keeps rough areas soft.',
        tags: ['Clean, dry skin', 'Regular use'],
        note: 'Do not use on open cuts or broken skin.',
      },
    ],
    products: [
      {
        category: 'Repair creams',
        name: 'Drico 5',
        form: 'Cream',
        pack: 'Urea 5%, Lactic acid 10% · 100 g',
        phase: 'available',
        summary: 'Repair cream for dry, hard and rough skin.',
      },
      {
        category: 'Repair creams',
        name: 'Drico 10',
        form: 'Cream',
        pack: 'Urea 10%, Lactic acid 2% · 100 g',
        phase: 'available',
        summary: 'Higher-urea cream for hands, heels and elbows.',
      },
      {
        category: 'Foot care',
        name: 'Kaplon',
        form: 'Foot cream',
        pack: 'Urea 25% · 220 g',
        phase: 'available',
        summary: 'Softens and nourishes dry, cracked feet.',
      },
    ],
  },
  {
    slug: 'oily-acne-prone-skin',
    title: 'Oily & Acne-Prone Skin',
    short: 'Cleansers that wash away excess oil and leave skin feeling fresh.',
    icon: 'sparkles',
    image: { src: null, alt: '', hint: 'Facial cleanser', art: 'sphere' },
    heading: 'Clean, fresh skin without the shine.',
    body: 'Oily skin needs regular, gentle cleansing. This range has a soap bar and a cleansing gel that wash away excess oil, dirt and sweat.',
    art: 'sphere',
    overview: [
      'Oily skin can look shiny and feel heavy, especially in a warm, humid climate like ours.',
      'Washing too hard can leave skin dry and tight. Gentle cleansing, morning and evening, is usually enough.',
      'These cleansers are made in our cosmetics unit in Mawanella, certified to ISO 9001:2015 and cosmetic GMP (ISO 22716).',
    ],
    subTopics: [
      {
        title: 'Soap bar',
        detail: 'Acvi is a soap bar with 2% salicylic acid for oily and acne-prone skin.',
        tags: ['Salicylic acid 2%', 'Soap bar'],
        note: 'Rinse off well and pat dry.',
      },
      {
        title: 'Cleansing gel',
        detail:
          'Acsela 3 is a cleansing gel that removes excess oil and respects the skin barrier.',
        tags: ['Cleansing gel', 'Oily skin'],
        note: 'A good choice if you prefer a gel to a soap bar.',
      },
      {
        title: 'After cleansing',
        detail:
          'Oily skin still needs moisture. Follow with a light gel cream and, in the daytime, sun protection.',
        tags: ['Light moisture', 'Sun protection'],
        note: 'Choose light textures that do not feel greasy.',
      },
      {
        title: 'Gentle habits',
        detail: 'Use your fingertips and lukewarm water, and avoid scrubbing or picking at spots.',
        tags: ['Lukewarm water', 'No scrubbing'],
        note: 'If acne is painful or does not settle, see a doctor.',
      },
    ],
    products: [
      {
        category: 'Soap',
        name: 'Acvi',
        form: 'Soap',
        pack: 'Salicylic acid 2% · 110 g',
        phase: 'available',
        summary: 'Cleansing soap bar for oily and acne-prone skin.',
      },
      {
        category: 'Cleansing gel',
        name: 'Acsela 3',
        form: 'Cleansing gel',
        pack: '100 ml',
        phase: 'available',
        summary: 'Removes excess oil and respects the skin barrier.',
      },
    ],
  },
  {
    slug: 'scalp-hair',
    title: 'Scalp & Hair',
    short: 'Simple care for a clean, fresh scalp.',
    icon: 'leaf',
    image: { src: null, alt: '', hint: 'Shampoo', art: 'molecule' },
    heading: 'A clean, fresh scalp, wash after wash.',
    body: 'Healthy-looking hair starts with a clean, comfortable scalp. A few simple habits make a real difference.',
    art: 'molecule',
    overview: [
      'Oil, sweat and product build-up can leave the scalp feeling heavy and hair looking flat.',
      'Every scalp is different. How often you wash depends on your hair, your scalp and your day.',
      'Our cosmetics unit in Mawanella is certified to ISO 9001:2015 and cosmetic GMP (ISO 22716).',
    ],
    subTopics: [
      {
        title: 'Know your scalp',
        detail: 'An oily scalp may need washing more often, and a dry scalp less often.',
        tags: ['Oily scalp', 'Dry scalp'],
        note: 'Notice how your scalp feels the day after washing.',
      },
      {
        title: 'Washing well',
        detail: 'Massage shampoo into a wet scalp with your fingertips, not your nails.',
        tags: ['Fingertips', 'Wet scalp'],
        note: 'Focus on the scalp rather than the ends of the hair.',
      },
      {
        title: 'Rinsing',
        detail: 'Rinse with lukewarm water until the hair no longer feels slippery.',
        tags: ['Lukewarm water', 'Rinse well'],
        note: 'Leftover shampoo can leave the scalp feeling itchy.',
      },
      {
        title: 'When to ask',
        detail: 'If itching, flaking or hair loss does not settle, see a doctor.',
        tags: ['Ask a doctor'],
        note: 'A doctor can find the cause and suggest the right care.',
      },
    ],
    products: [],
  },
  {
    slug: 'even-tone-sun-care',
    title: 'Even Tone & Sun Care',
    short: 'Care for a more even-looking tone, and daily SPF 50+ protection.',
    icon: 'sun',
    image: { src: null, alt: '', hint: 'Sunscreen', art: 'sphere' },
    heading: 'Even-looking tone starts with sun care.',
    body: 'Strong sun can make uneven tone more visible. This range pairs a care cream with a tinted SPF 50+ sun protector for every day.',
    art: 'sphere',
    overview: [
      'In a tropical climate, skin meets strong sunlight all year round, even on cloudy days.',
      'Daily sun protection comes first. A tone cream works best alongside it, not in place of it.',
      'These products are made in our cosmetics unit in Mawanella, certified to ISO 9001:2015 and cosmetic GMP (ISO 22716).',
    ],
    subTopics: [
      {
        title: 'Tone care',
        detail:
          'Averma is a cream with kojic acid, alpha arbutin and niacinamide for a more even-looking tone.',
        tags: ['Kojic acid', 'Alpha arbutin', 'Niacinamide'],
        note: 'For uneven tone, not for changing your natural skin colour.',
      },
      {
        title: 'Daily sun protection',
        detail: 'Sun-Sec is a tinted, moisturising sun protector with broad-spectrum SPF 50+.',
        tags: ['SPF 50+', 'Broad spectrum', 'Tinted'],
        note: 'Reapply every two hours outdoors, and after swimming or sweating.',
      },
      {
        title: 'Using them together',
        detail: 'In the morning, finish your routine with sun protection as the last step.',
        tags: ['Morning', 'Last step'],
        note: 'Cover the face, neck and ears.',
      },
      {
        title: 'Go gently',
        detail: 'Try a new cream on a small area first, and stop if your skin feels irritated.',
        tags: ['Patch test', 'One product at a time'],
        note: 'See a doctor about dark patches that spread or change.',
      },
    ],
    products: [
      {
        category: 'Tone care',
        name: 'Averma',
        form: 'Cream',
        pack: 'Kojic acid 5%, Alpha arbutin, Niacinamide · 50 g',
        phase: 'available',
        summary: 'Cream for a more even-looking tone.',
      },
      {
        category: 'Sun care',
        name: 'Sun-Sec',
        form: 'Tinted sun protector',
        pack: 'SPF 50+ · 50 g',
        phase: 'available',
        summary: 'Broad-spectrum, moisturising daily sun protection.',
      },
    ],
  },
  {
    slug: 'baby-care',
    title: 'Baby Care',
    short: 'Gentle everyday care for delicate baby skin.',
    icon: 'baby',
    image: { src: null, alt: '', hint: 'Baby care products', art: 'bubbles' },
    heading: 'Gentle care for the softest skin.',
    body: 'Baby skin is delicate and loses moisture easily. This range keeps daily care simple, from bath time to moisturising and diaper area care.',
    art: 'bubbles',
    overview: [
      "A baby's skin is thinner than an adult's and still developing, so it needs a lighter touch.",
      'Short, simple routines work best: clean gently, pat dry and moisturise.',
      'These products are made in our cosmetics unit in Mawanella, certified to ISO 9001:2015 and cosmetic GMP (ISO 22716).',
    ],
    subTopics: [
      {
        title: 'Daily moisture',
        detail:
          'Senki is a paraben-free moisturising baby lotion with shea butter and cocoa butter.',
        tags: ['Shea butter', 'Cocoa butter', 'Paraben-free'],
        note: 'Smooth on after a bath, while the skin is still slightly damp.',
      },
      {
        title: 'Diaper area care',
        detail: 'Beblo is a cream that helps look after the delicate skin of the diaper area.',
        tags: ['Diaper area', 'Delicate skin'],
        note: 'Use on clean, dry skin.',
      },
      {
        title: 'Bath time',
        detail:
          'Joell is a bath additive with oil that disperses in water. Olivo is a moisturising soap bar.',
        tags: ['Bath additive', 'Soap bar'],
        note: 'Bath oil can make surfaces slippery, so hold your baby securely.',
      },
      {
        title: 'When to see a doctor',
        detail:
          'Ask a doctor if a rash does not settle, looks sore or spreads, or if your baby has a fever.',
        tags: ['Ask a doctor'],
        note: 'Try any new product on a small area first.',
      },
    ],
    products: [
      {
        category: 'Lotion',
        name: 'Senki',
        form: 'Baby lotion',
        pack: '225 g',
        phase: 'available',
        summary: 'Paraben-free moisturiser with shea butter and cocoa butter.',
      },
      {
        category: 'Diaper care',
        name: 'Beblo',
        form: 'Cream',
        pack: '80 g',
        phase: 'available',
        summary: 'Cream for the delicate skin of the diaper area.',
      },
      joell,
      olivo,
    ],
  },
]

/** Every cosmetic product once, even if it is in two groups. Shared products must be the same constant. */
export const cosmeticProducts: CosmeticProduct[] = [
  ...new Set(cosmeticGroups.flatMap((group) => ('products' in group ? group.products : []))),
]

/** The group behind a detail page, or undefined while the group has no page content. */
export const getCosmeticPage = (slug: string): CosmeticGroupPage | undefined =>
  cosmeticGroups.find((g): g is CosmeticGroupPage => g.slug === slug && 'overview' in g)

export interface CosmeticCard extends CosmeticGroup {
  to: string
}

/** Cosmetic groups that take the place of a therapeutic area card: area slug → group slug. Areas not listed get no card. */
const replacedAreas: Record<string, string> = {
  dermatology: 'daily-moisture-dry-skin',
  'respiratory-allergy': 'rough-cracked-skin',
  'digestive-health': 'oily-acne-prone-skin',
  'pain-fever': 'scalp-hair',
  'oral-care': 'even-tone-sun-care',
  nutraceuticals: 'baby-care',
}

/** Cards on the Cosmetic page, also used for "Explore other areas" on the group pages. */
export const cosmeticCards: CosmeticCard[] = therapeuticAreas.flatMap((area) => {
  const group = cosmeticGroups.find((g) => g.slug === replacedAreas[area.slug])
  if (!group) return []
  const { slug, title, short, icon, image } = group
  return [{ slug, title, short, icon, image, to: `/therapeutic-areas/cosmetic/${slug}` }]
})
