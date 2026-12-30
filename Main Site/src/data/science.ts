import type { ArtName, IconItem, ImageRef } from '@/types/content'

// Copy for the Science page. TODO: confirm all copy and claims with Diplopharma.

// Photo: Unsplash (free licence) — see public/images/CREDITS.md
export const scienceHero = {
  kicker: 'Diplo Pharma International Research',
  image: {
    src: '/images/science-hero.webp',
    avif: '/images/science-hero.avif',
    alt: '',
    hint: 'Hero render — blue glass spheres',
    width: 2000,
    height: 1125,
  } satisfies ImageRef,
}

export const scienceIntro = {
  eyebrow: 'Science',
  title: 'Inside the science shaping tomorrow’s medicine.',
  body: 'We start with biology. By understanding precisely how disease begins and progresses, we can design medicines that act on its causes, and test them in the people most likely to benefit.',
  cta: { label: 'Our R&D Approach', to: '#research-platform' },
  pills: [
    'Biology-led discovery',
    'Precision innovation',
    'Collaborative by design',
    'Impact at the core',
  ],
}

export const bodyMapHeading = {
  eyebrow: 'Our Focus',
  title: 'Understanding disease differently.',
}

export const processHeading = {
  eyebrow: 'How We Work',
  title: 'From Question to Medicine.',
  body: 'A disciplined path that turns a scientific question into a medicine patients can trust.',
}

export const processSteps: IconItem[] = [
  {
    icon: 'lightbulb',
    title: 'Understand Disease',
    body: 'Study patients, tissues and data to see what really drives illness.',
  },
  {
    icon: 'target',
    title: 'Identify Target',
    body: 'Pinpoint the gene, protein or pathway most worth changing.',
  },
  {
    icon: 'atom',
    title: 'Discover Molecules',
    body: 'Design and refine candidates that act on the target safely.',
  },
  {
    icon: 'microscope',
    title: 'Validate Findings',
    body: 'Confirm effects across models before any human study.',
  },
  {
    icon: 'testTubes',
    title: 'Clinical Development',
    body: 'Test safety and benefit in carefully designed trials.',
  },
  {
    icon: 'handHeart',
    title: 'Patient Impact',
    body: 'Work with health systems so medicines reach patients.',
  },
]

export const globeImpact = {
  eyebrow: 'Global Reach',
  title: 'Advancing science.\nImproving lives.',
  callouts: [
    {
      icon: 'network',
      title: 'Global Collaboration',
      body: 'Research partners across five continents.',
    },
    { icon: 'mapPin', title: 'Local Focus', body: 'Studies designed around local health needs.' },
    { icon: 'handHeart', title: 'Patient Impact', body: 'Medicines reaching millions every year.' },
  ] satisfies IconItem[],
  /** [lat, lon] of research hubs and partner sites — TODO: confirm real locations */
  locations: [
    [51.5, -0.12],
    [40.7, -74.0],
    [1.35, 103.8],
    [6.93, 79.85],
    [-33.9, 151.2],
    [19.4, -99.1],
    [-23.5, -46.6],
    [35.7, 139.7],
    [52.5, 13.4],
    [-1.29, 36.8],
  ] as [number, number][],
}

export const peopleScience = {
  eyebrow: 'Our People',
  title: 'Science Powered by People.',
  body: 'Breakthroughs come from people who ask better questions together. Our teams bring biologists, chemists, clinicians and data scientists into the same room from day one.',
  image: {
    src: '/images/team-science.webp',
    avif: '/images/team-science.avif',
    width: 1400,
    height: 1120,
    alt: 'Gloved hands pipetting samples at a laboratory bench',
    hint: 'Team photo — scientists collaborating',
    art: 'dna',
  } satisfies ImageRef,
}

export const scienceStatement = ['Our Science', '& Research']

export const researchPlatform: { title: string; body: string; art: ArtName }[] = [
  {
    title: 'Discovery Biology',
    body: 'Uncovering the mechanisms of disease to find targets worth pursuing.',
    art: 'petri',
  },
  {
    title: 'Precision Medicine',
    body: 'Using biomarkers to match the right therapy to the right patient.',
    art: 'dna',
  },
  {
    title: 'Clinical Development',
    body: 'Designing trials that answer clear questions, safely and efficiently.',
    art: 'capsule',
  },
  {
    title: 'Digital & AI Research',
    body: 'Applying data science to make faster, better-informed decisions.',
    art: 'molecule',
  },
]

export const researchPlatformHeading = {
  eyebrow: 'Platform',
  title: 'Our Research Platform',
  body: 'Four connected capabilities that carry an idea from the bench to the bedside.',
}
