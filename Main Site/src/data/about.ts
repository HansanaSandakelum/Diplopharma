import type { IconItem, Milestone } from '@/types/content'

// Copy for the About page. TODO: confirm with Diplopharma — milestones and certifications are placeholders.

export const aboutHero = {
  eyebrow: 'About Us',
  title: 'A company built on careful science and lasting trust.',
  body: 'Diplopharma was founded on a simple belief: that patients deserve medicines developed with rigor, made with care and delivered with integrity.',
  image: {
    src: '/images/about-hero.webp',
    width: 1600,
    height: 900,
    alt: 'Exterior of the Diplopharma facility surrounded by trees',
    hint: 'About hero — company building',
    art: 'sphere',
  },
}

export const milestones: Milestone[] = [
  {
    year: '[YEAR]',
    title: 'Founded',
    body: 'Diplopharma is founded by a small team of scientists and physicians.',
  },
  {
    year: '[YEAR]',
    title: 'First laboratory',
    body: 'Our first research laboratory opens, focused on immunology.',
  },
  {
    year: '[YEAR]',
    title: 'Manufacturing',
    body: 'A GMP-certified manufacturing site begins production.',
  },
  {
    year: '[YEAR]',
    title: 'Going global',
    body: 'Our medicines become available in more than ten markets.',
  },
  {
    year: '[YEAR]',
    title: 'Research centre',
    body: 'A new research and innovation centre brings teams together.',
  },
  {
    year: '[YEAR]',
    title: 'Digital science',
    body: 'We establish a dedicated Digital & AI Research group.',
  },
  {
    year: '[YEAR]',
    title: 'Today',
    body: 'More than 1,500 colleagues serving patients in 30+ markets.',
  },
]

export const missionVision = [
  {
    label: 'Our Mission',
    text: 'To discover, develop and deliver medicines that make a meaningful difference to people living with serious disease.',
  },
  {
    label: 'Our Vision',
    text: 'A world where every patient has access to treatments shaped by the best of science and by their own needs.',
  },
]

export const aboutValues: IconItem[] = [
  {
    icon: 'flask',
    title: 'Science',
    body: 'We follow the evidence, especially when it surprises us.',
  },
  { icon: 'scale', title: 'Balance', body: 'We weigh benefit and risk openly and honestly.' },
  { icon: 'repeat', title: 'Consistency', body: 'We hold quality constant, everywhere we work.' },
  { icon: 'trophy', title: 'Results', body: 'We judge ourselves by what changes for patients.' },
]

export const certifications = [
  { name: 'EU GMP', body: 'Good Manufacturing Practice' },
  { name: 'WHO-GMP', body: 'World Health Organization GMP' },
  { name: 'ISO 9001', body: 'Quality management' },
  { name: 'ISO 14001', body: 'Environmental management' },
  { name: 'ISO 45001', body: 'Occupational health & safety' },
]
