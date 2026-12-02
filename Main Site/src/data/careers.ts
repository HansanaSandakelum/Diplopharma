import type { IconItem, ImageRef } from '@/types/content'

// TODO: confirm with Diplopharma — benefits vary by country; quotes need employee consent.

export const careersHero = {
  eyebrow: 'Careers',
  title: 'Do the most meaningful work of your career.',
  body: 'Join colleagues who care deeply about science, about each other and about the patients who depend on what we do.',
  image: {
    src: '/images/careers-lab.webp',
    avif: '/images/careers-lab.avif',
    width: 1000,
    height: 1250,
    alt: 'Pipette dispensing liquid into a glass bottle in the lab',
    hint: 'Culture photo — team collaboration',
    art: 'bubbles',
  } satisfies ImageRef,
}

export const benefits: IconItem[] = [
  {
    icon: 'heartPulse',
    title: 'Health & wellbeing',
    body: 'Comprehensive medical cover and mental-health support.',
  },
  {
    icon: 'clock',
    title: 'Flexible working',
    body: 'Hybrid patterns that fit the work and your life.',
  },
  {
    icon: 'graduation',
    title: 'Learning',
    body: 'An annual learning budget and access to mentors.',
  },
  { icon: 'baby', title: 'Family leave', body: 'Generous parental leave for every parent.' },
  { icon: 'wallet', title: 'Reward', body: 'Competitive pay, bonus and retirement plans.' },
  { icon: 'plane', title: 'Time to recharge', body: 'Paid time off plus volunteering days.' },
]

export const employeeQuotes = [
  {
    quote:
      'I joined to do good science. I stayed because the people here genuinely care about the outcome.',
    name: '[Name]',
    role: 'Principal Scientist, Immunology',
  },
  {
    quote: 'Nobody here says “that’s not my job”. When a study needs help, people show up.',
    name: '[Name]',
    role: 'Clinical Operations Lead',
  },
  {
    quote:
      'Quality isn’t a department, it’s a habit. You feel that on the factory floor every day.',
    name: '[Name]',
    role: 'Production Supervisor',
  },
]
