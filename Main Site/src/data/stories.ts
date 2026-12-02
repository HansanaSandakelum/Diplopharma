import type { Story } from '@/types/content'

// TODO: confirm with Diplopharma — replace with real, consented patient stories and films.

export const stories: Story[] = [
  {
    slug: 'maya',
    name: 'Maya',
    title: "Maya's Story",
    caption: 'Living with a chronic condition',
    duration: '01:42',
    quote: 'I stopped planning my life around flare-ups. Now I plan it around the people I love.',
    image: {
      src: null,
      alt: 'Maya smiling outdoors in soft morning light',
      hint: 'Portrait — Maya',
      art: 'bubbles',
    },
  },
  {
    slug: 'daniel',
    name: 'Daniel',
    title: "Daniel's Story",
    caption: 'Taking part in a clinical trial',
    duration: '02:15',
    quote: 'Joining the study felt like a way to help the next person, not just myself.',
    image: {
      src: null,
      alt: 'Daniel talking with a research nurse',
      hint: 'Portrait — Daniel',
      art: 'molecule',
    },
  },
  {
    slug: 'amara',
    name: 'Amara',
    title: "Amara's Story",
    caption: 'Caring for a parent with heart failure',
    duration: '01:58',
    quote: 'Good information made me a better carer. It gave us both more confidence.',
    image: {
      src: null,
      alt: 'Amara walking with her father in a park',
      hint: 'Portrait — Amara',
      art: 'sphere',
    },
  },
  {
    slug: 'leo',
    name: 'Leo',
    title: "Leo's Story",
    caption: 'Growing up with a rare disease',
    duration: '02:31',
    quote: 'I want people to see me first, and my diagnosis second.',
    image: {
      src: null,
      alt: 'Leo playing football with friends',
      hint: 'Portrait — Leo',
      art: 'dna',
    },
  },
  {
    slug: 'sofia',
    name: 'Sofia',
    title: "Sofia's Story",
    caption: 'Returning to work after treatment',
    duration: '01:36',
    quote: 'The first day back at my desk felt like a small, quiet victory.',
    image: {
      src: null,
      alt: 'Sofia at her desk in a bright office',
      hint: 'Portrait — Sofia',
      art: 'capsule',
    },
  },
]
