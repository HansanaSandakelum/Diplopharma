import type { Leader } from '@/types/content'

// TODO: confirm with Diplopharma — replace with real leadership names, photos and bios.

const photo = (role: string) => ({
  src: null,
  alt: `Portrait of the ${role}`,
  hint: `Headshot — ${role}`,
})

export const leadership: Leader[] = [
  {
    name: '[Name Surname]',
    role: 'Chief Executive Officer',
    bio: [
      'Leads Diplopharma’s strategy and its commitment to science that makes a difference for patients.',
      'Previously held senior leadership roles across research and commercial functions. [Add real biography.]',
    ],
    image: photo('Chief Executive Officer'),
  },
  {
    name: '[Name Surname]',
    role: 'Chief Scientific Officer',
    bio: [
      'Oversees discovery research and translational science across all therapeutic areas.',
      'Trained as a physician-scientist. [Add real biography.]',
    ],
    image: photo('Chief Scientific Officer'),
  },
  {
    name: '[Name Surname]',
    role: 'Chief Medical Officer',
    bio: [
      'Responsible for clinical development, medical affairs and patient safety.',
      '[Add real biography.]',
    ],
    image: photo('Chief Medical Officer'),
  },
  {
    name: '[Name Surname]',
    role: 'Chief Financial Officer',
    bio: ['Leads finance, investor relations and corporate development.', '[Add real biography.]'],
    image: photo('Chief Financial Officer'),
  },
  {
    name: '[Name Surname]',
    role: 'Chief Operations Officer',
    bio: ['Runs manufacturing, quality and global supply.', '[Add real biography.]'],
    image: photo('Chief Operations Officer'),
  },
  {
    name: '[Name Surname]',
    role: 'Chief People Officer',
    bio: [
      'Shapes culture, talent and wellbeing for colleagues worldwide.',
      '[Add real biography.]',
    ],
    image: photo('Chief People Officer'),
  },
]
