import type { Insight, InsightCategory } from '@/types/content'

// TODO: confirm with Diplopharma — placeholder articles; replace with approved news content.

export const insightCategories: InsightCategory[] = [
  'Science',
  'Company',
  'Patients',
  'Responsibility',
  'Partnerships',
]

export const insights: Insight[] = [
  {
    slug: 'mapping-the-tumor-microenvironment',
    title: 'Mapping the tumor microenvironment, one cell at a time',
    excerpt:
      'Single-cell tools are changing how we see cancer. Our teams explain what that means for designing the next generation of therapies.',
    category: 'Science',
    date: '2026-11-12',
    author: 'Diplopharma R&D',
    featured: true,
    areas: ['dermatology'],
    image: {
      src: '/images/news-tumor.webp',
      avif: '/images/news-tumor.avif',
      width: 1600,
      height: 900,
      alt: 'Fluorescence microscopy of tumor cells',
      hint: 'Microscopy image',
      art: 'cells',
    },
    body: [
      {
        type: 'p',
        text: 'For decades, cancer research looked at tumors as a single mass. Today we can study them cell by cell, and the picture is far richer than we imagined.',
      },
      {
        type: 'p',
        text: 'Within one tumor there are cancer cells, immune cells, blood vessels and supporting tissue, all signaling to one another. That neighborhood, the tumor microenvironment, often decides whether a therapy works.',
      },
      { type: 'h2', text: 'Why single-cell data matters' },
      {
        type: 'p',
        text: 'Single-cell sequencing lets researchers see which genes are active in each individual cell. Patterns that were averaged away before become visible.',
      },
      {
        type: 'ul',
        items: [
          'Spot rare cell populations that resist treatment',
          'Understand how immune cells are kept out of a tumor',
          'Find biomarkers that predict response earlier',
        ],
      },
      {
        type: 'quote',
        text: 'The more precisely we can describe a tumor, the more precisely we can treat it.',
        cite: 'Head of Oncology Research',
      },
      { type: 'h2', text: 'From insight to medicine' },
      {
        type: 'p',
        text: 'These insights feed directly into how we choose targets and design clinical studies. The goal is simple: the right therapy, for the right patient, sooner.',
      },
    ],
  },
  {
    slug: 'skin-whitening-creams-what-to-check',
    title: 'Skin whitening creams: what to check before you buy',
    excerpt:
      'Sri Lankan doctors are seeing more people harmed by whitening creams. Here is what can be hidden inside, and how to choose more safely.',
    category: 'Patients',
    date: '2026-12-28',
    author: 'Diplo Pharma',
    areas: ['dermatology'],
    image: {
      src: '/images/area-dermatology.webp',
      avif: '/images/area-dermatology.avif',
      width: 1600,
      height: 1000,
      alt: 'Dermatology',
      hint: 'Dermatology cream image',
      art: 'cells',
    },
    body: [
      {
        type: 'p',
        text: 'Whitening creams are easy to find in shops, salons and online. Some are made responsibly. Others contain ingredients that never appear on the label, and those can harm the skin and the rest of the body.',
      },
      { type: 'h2', text: 'Why doctors are concerned' },
      {
        type: 'p',
        text: [
          'In August 2025, Sri Lanka\'s National Poison Prevention Week took "The Danger of Using Skin Whitening Creams" as its theme. At the media briefing, specialist doctor Deepthi Fernando ',
          {
            text: 'reported a rapid increase in patients affected by these creams',
            href: 'https://www.newswire.lk/2025/08/15/experts-warn-rise-in-health-issues-linked-to-skin-whitening-creams/',
          },
          ' and said mercury and steroids are commonly found in creams on the local market.',
        ],
      },
      {
        type: 'p',
        text: [
          'This is not a new problem. In 2018, the Sunday Times reported on tests by the Industrial Technology Institute. ',
          {
            text: 'Only 13 of 24 creams were within the mercury limit',
            href: 'https://www.sundaytimes.lk/180513/news/beauty-and-the-beast-293858.html',
          },
          ' of 1 milligram per kilogram. Some imported creams contained up to 25,000 milligrams per kilogram.',
        ],
      },
      { type: 'h2', text: 'What can be hidden inside' },
      {
        type: 'p',
        text: [
          { text: 'Mercury.', bold: true },
          ' Mercury blocks the production of melanin, the pigment that gives skin its colour and helps protect it from the sun. It can also be absorbed into the body and affect the kidneys and the nervous system. The World Health Organization says skin lightening products that contain mercury ',
          {
            text: 'are hazardous to health and have been banned in many countries',
            href: 'https://www.who.int/publications/i/item/WHO-CED-PHE-EPE-19.13',
          },
          '.',
        ],
      },
      {
        type: 'p',
        text: [
          { text: 'Strong steroids.', bold: true },
          ' Steroid creams are useful medicines when a doctor prescribes them for a skin condition. Used on the face for weeks or months without advice, they can thin the skin and cause stretch marks.',
        ],
      },
      {
        type: 'p',
        text: [
          { text: 'Hydroquinone.', bold: true },
          " This ingredient lightens dark patches. It should be used only for a diagnosed condition and under a doctor's supervision.",
        ],
      },
      { type: 'h2', text: 'The risk to your family' },
      {
        type: 'p',
        text: [
          'Mercury does not stay with the person who uses the cream. The US Food and Drug Administration warns that ',
          {
            text: 'families can breathe in mercury vapour or touch it on shared towels and washcloths',
            href: 'https://www.fda.gov/consumers/consumer-updates/mercury-poisoning-linked-skin-products',
          },
          '. Pregnant women, nursing babies and young children are especially vulnerable.',
        ],
      },
      { type: 'h2', text: 'Check before you buy' },
      {
        type: 'ul',
        items: [
          "Look for a full ingredient list, the manufacturer's name and an address.",
          'Look for a batch number and an expiry date.',
          'Do not use a product that lists mercury, mercuric, mercurous chloride, calomel or mercurio.',
          [
            'Ask the seller or a pharmacist whether the product is ',
            {
              text: 'registered with the National Medicines Regulatory Authority',
              href: 'https://nmra.gov.lk/pages/cosmetics',
            },
            '.',
          ],
          'Be careful with creams in unlabelled jars, and with any promise of fairer skin within days.',
        ],
      },
      {
        type: 'p',
        text: 'A clean label is not proof that a cream is safe, because harmful ingredients are often left off it.',
      },
      { type: 'h2', text: 'If you are already using one' },
      {
        type: 'p',
        text: 'If the label lists mercury, stop using the cream, wash your hands and any skin it has touched, and seal the pack in a plastic bag. Then ask a doctor for advice and take the pack with you. Tell the doctor about any tremor, memory problems, changes in vision or hearing, or numbness in the hands, feet or around the mouth.',
      },
      {
        type: 'p',
        text: 'If you think the cream contains a steroid and you have used it for a long time, speak to a doctor about how to stop. The skin can flare after a strong steroid is stopped.',
      },
      { type: 'h2', text: 'Dark patches need a diagnosis' },
      {
        type: 'p',
        text: 'New dark patches have many causes, and the right treatment depends on the cause. A doctor can tell you what you are dealing with before you spend money on a cream. Daily sun protection helps in most cases. Healthy skin does not need to be fairer skin.',
      },
    ],
    sources: [
      {
        label: 'Experts warn rise in health issues linked to skin whitening creams, Newswire, 2025',
        href: 'https://www.newswire.lk/2025/08/15/experts-warn-rise-in-health-issues-linked-to-skin-whitening-creams/',
      },
      {
        label: 'Beauty and the beast, Sunday Times, 2018',
        href: 'https://www.sundaytimes.lk/180513/news/beauty-and-the-beast-293858.html',
      },
      {
        label: 'Mercury in skin lightening products, World Health Organization',
        href: 'https://www.who.int/publications/i/item/WHO-CED-PHE-EPE-19.13',
      },
      {
        label: 'Mercury poisoning linked to skin products, US Food and Drug Administration',
        href: 'https://www.fda.gov/consumers/consumer-updates/mercury-poisoning-linked-skin-products',
      },
      {
        label: 'Cosmetics, National Medicines Regulatory Authority',
        href: 'https://nmra.gov.lk/pages/cosmetics',
      },
    ],
    note: 'This information is for general education and does not replace advice from your doctor or pharmacist.',
  },
  {
    slug: 'ai-in-early-discovery',
    title: 'Where AI is genuinely helping early drug discovery',
    excerpt:
      'Machine learning is not a shortcut, but it is a powerful new instrument. A look at where it is adding real value in our labs.',
    category: 'Science',
    date: '2026-10-28',
    author: 'Digital & AI Research',
    featured: true,
    image: {
      src: '/images/news-ai.webp',
      avif: '/images/news-ai.avif',
      width: 1600,
      height: 900,
      alt: 'Scientist pointing at a microscopy image on a computer screen',
      hint: 'Data science photo',
      art: 'molecule',
    },
    body: [
      {
        type: 'p',
        text: 'Artificial intelligence gets a lot of attention in drug discovery. Inside our labs, the conversation is more practical: where does it help scientists make better decisions?',
      },
      { type: 'h2', text: 'Three places it is working today' },
      {
        type: 'ul',
        items: [
          'Prioritizing which molecules to synthesize next',
          'Predicting properties such as solubility before lab testing',
          'Finding patterns in large imaging datasets',
        ],
      },
      {
        type: 'p',
        text: 'In each case, models suggest and scientists decide. Every prediction is checked against experimental data.',
      },
      {
        type: 'quote',
        text: 'AI does not replace the experiment. It helps us choose better experiments.',
      },
    ],
  },
  {
    slug: 'access-programs-update',
    title: 'Expanding access to essential medicines',
    excerpt:
      'An update on our access programs and what we are learning from partners on the ground.',
    category: 'Responsibility',
    date: '2026-09-30',
    author: 'Global Access Team',
    areas: ['anti-infectives-antiseptics'],
    image: {
      src: '/images/news-access.webp',
      avif: '/images/news-access.avif',
      width: 1600,
      height: 900,
      alt: 'Pharmacist checking medicines on a pharmacy shelf',
      hint: 'Field photo',
      art: 'capsule',
    },
    body: [
      {
        type: 'p',
        text: 'Discovering a medicine is only half the work. It also has to reach the people who need it, wherever they live.',
      },
      {
        type: 'p',
        text: 'This year our access programs grew to include new partners and new countries. We share what is working, and what we still need to improve.',
      },
      { type: 'h2', text: 'Listening first' },
      {
        type: 'p',
        text: 'Every program begins with conversations with local health systems, clinicians and patient groups. Their insight shapes pricing, supply and training.',
      },
    ],
  },
  {
    slug: 'new-research-collaboration',
    title: 'A new research collaboration in immunology',
    excerpt:
      'We are joining forces with an academic partner to study the biology of chronic inflammation.',
    category: 'Partnerships',
    date: '2026-09-04',
    author: 'Diplopharma Newsroom',
    areas: ['oral-care'],
    image: {
      src: '/images/news-collab.webp',
      avif: '/images/news-collab.avif',
      width: 1600,
      height: 900,
      alt: 'Three researchers in lab coats reviewing data on a tablet',
      hint: 'Partnership photo',
      art: 'bubbles',
    },
    body: [
      {
        type: 'p',
        text: 'Diplopharma has entered a multi-year research collaboration focused on the immune pathways behind chronic inflammatory disease.',
      },
      {
        type: 'p',
        text: 'The partnership combines academic expertise in immune biology with our experience in translational science and clinical development.',
      },
    ],
  },
  {
    slug: 'clinical-trial-diversity',
    title: 'Why clinical trials should look like the patients they serve',
    excerpt:
      'Diverse trial populations lead to better evidence. Here is how we are changing the way we design and run studies.',
    category: 'Patients',
    date: '2026-08-19',
    author: 'Clinical Development',
    areas: ['respiratory-allergy', 'digestive-health'],
    image: {
      src: '/images/news-clinic.webp',
      avif: '/images/news-clinic.avif',
      width: 1600,
      height: 900,
      alt: 'Doctor talking with a patient in a bright clinic room',
      hint: 'Clinic photo',
      art: 'sphere',
    },
    body: [
      {
        type: 'p',
        text: 'Medicines are used by people of every age, background and ancestry. The studies that test them should reflect that.',
      },
      {
        type: 'ul',
        items: [
          'Choosing trial sites closer to under-represented communities',
          'Reducing travel and time burden for participants',
          'Publishing diversity goals for each late-stage study',
        ],
      },
    ],
  },
  {
    slug: 'manufacturing-energy',
    title: 'Cutting energy use across our manufacturing network',
    excerpt:
      'Small engineering changes are adding up to a meaningful drop in our carbon footprint.',
    category: 'Responsibility',
    date: '2026-07-22',
    author: 'Operations',
    image: {
      src: '/images/news-manufacturing.webp',
      avif: '/images/news-manufacturing.avif',
      width: 1600,
      height: 900,
      alt: 'Technicians in protective clothing working in a clean room',
      hint: 'Manufacturing photo',
      art: 'petri',
    },
    body: [
      {
        type: 'p',
        text: 'Manufacturing medicines takes energy. Our engineering teams have been working site by site to use less of it.',
      },
      {
        type: 'p',
        text: 'Heat recovery, smarter air handling and renewable electricity contracts are all part of the plan.',
      },
    ],
  },
  {
    slug: 'neuroscience-patient-advisors',
    title: 'Patient advisors are shaping our neuroscience research',
    excerpt:
      'People living with neurological conditions now advise our teams from the earliest stages of research.',
    category: 'Patients',
    date: '2026-06-10',
    author: 'Neuroscience Research',
    areas: ['pain-fever'],
    image: {
      src: '/images/news-advisors.webp',
      avif: '/images/news-advisors.avif',
      width: 1600,
      height: 900,
      alt: 'Two people in discussion in a bright meeting room',
      hint: 'Advisory board photo',
      art: 'dna',
    },
    body: [
      {
        type: 'p',
        text: 'We have formed a patient advisory group to help our neuroscience teams understand what matters most in daily life.',
      },
      {
        type: 'p',
        text: 'Their input already influences which outcomes we measure in clinical studies.',
      },
    ],
  },
  {
    slug: 'annual-update',
    title: 'Our year in science: highlights and what comes next',
    excerpt:
      'A look back at the milestones across our research programs, and the questions we are excited to tackle next.',
    category: 'Company',
    date: '2026-05-15',
    author: 'Office of the CEO',
    image: {
      src: '/images/news-annual.webp',
      avif: '/images/news-annual.avif',
      width: 1600,
      height: 900,
      alt: 'Researcher at an instrument in a modern laboratory',
      hint: 'Team photo',
      art: 'molecule',
    },
    body: [
      {
        type: 'p',
        text: 'It has been a year of steady progress across our pipeline and our partnerships.',
      },
      {
        type: 'p',
        text: 'More importantly, it has been a year in which we listened more closely to patients and the clinicians who care for them.',
      },
    ],
  },
]

export const getInsight = (slug: string): Insight | undefined =>
  insights.find((insight) => insight.slug === slug)
