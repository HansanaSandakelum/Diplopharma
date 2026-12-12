import type { IconItem, ImageRef, Milestone } from '@/types/content'

// Copy for the About page. TODO: confirm with Diplopharma — milestones and certifications are placeholders.

export const aboutHero = {
  eyebrow: 'OUR PURPOSE',
  title: '"Every life deserves the same care we’d want for our own — no matter where they were born."',
  body: 'We believe everyone deserves a good life, irrespective of where they live. We discover, develop and deliver medicines that make a meaningful difference to people living with disease.We believe everyone deserves a good life, irrespective of where they live. We discover, develop and deliver medicines that make a meaningful difference to people living with serious disease.',
  image: {
    src: '/images/about-hero.webp',
    width: 1600,
    height: 900,
    alt: 'Exterior of the Diplopharma facility surrounded by trees',
    hint: 'About hero — company building',
    art: 'sphere',
  } satisfies ImageRef,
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
    text: 'We make every product that leaves our hands as if someone from our own family depends on it — because somewhere, someone does. Held to the same standard we would never compromise for our own.',
    body: 'We manufacture and deliver medicines that meet the appropriate quality and regulatory standards.',
  },
  {
    label: 'Our Vision',
    text: 'From our motherland to the world, we prove that trust isn’t inherited — it’s earned, one batch, one life at a time.',
    body: 'We will place quality medicines in people’s hands wherever they are needed.',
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

/* D·I·P·L·O — each value starts with a letter of the company name */
export const diploValues: { letter: string; title: string; body: string }[] = [
  {
    letter: 'D',
    title: 'Dedication',
    body: 'Unwavering commitment to patients, customers and colleagues — we finish what we start and we stand behind every batch.',
  },
  {
    letter: 'I',
    title: 'Innovation',
    body: 'Continual improvement in formulation, process and service, guided by science and by what clinicians and patients tell us.',
  },
  {
    letter: 'P',
    title: 'Precision',
    body: 'Right first time, every time. Documented, validated and verified — because in medicine, details are outcomes.',
  },
  {
    letter: 'L',
    title: 'Life',
    body: 'Every product touches a life. Patient safety and wellbeing come before every commercial consideration.',
  },
  {
    letter: 'O',
    title: 'Origin',
    body: 'Proudly Sri Lankan and built to international standards — demonstrating to the world what our motherland can make.',
  },
]

export const certifications = [
  { name: 'EU GMP', body: 'Good Manufacturing Practice' },
  { name: 'WHO-GMP', body: 'World Health Organization GMP' },
  { name: 'ISO 9001', body: 'Quality management' },
  { name: 'ISO 14001', body: 'Environmental management' },
  { name: 'ISO 45001', body: 'Occupational health & safety' },
]
