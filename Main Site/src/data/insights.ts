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
    author: 'Diplo Pharma International R&D',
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
    author: 'Diplo Pharma International',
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
    slug: 'how-much-steroid-cream-fingertip-guide',
    title: 'How much steroid cream is enough? The fingertip guide',
    excerpt:
      'Too little may not work, and too much for too long can thin the skin. One simple measure helps you get it right.',
    category: 'Patients',
    date: '2026-12-28',
    author: 'Diplo Pharma International',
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
        text: '"Apply a thin layer" is common advice for steroid creams, but it leaves people guessing. Some use so little that the skin does not improve. Others use a strong cream for far longer than they should. The fingertip unit makes the amount easy to judge.',
      },
      { type: 'h2', text: 'What a fingertip unit is' },
      {
        type: 'p',
        text: [
          "Squeeze a line of cream along an adult's index finger, from the tip to the first crease. That is one fingertip unit, or ",
          {
            text: 'about half a gram from a standard tube',
            href: 'https://aafp.org/afp/2021/0315/p337.html',
          },
          '. It covers an area about the size of two adult hands, counting the palm and fingers.',
        ],
      },
      { type: 'h2', text: 'How much an adult needs' },
      {
        type: 'p',
        text: 'These are the usual amounts for one application when the whole area is affected:',
      },
      {
        type: 'ul',
        items: [
          'One hand, front and back: 1 unit',
          'One foot: 2 units',
          'Face and neck: 2.5 units',
          'One arm: 3 units',
          'One leg: 6 units',
          'Front of the body: 7 units',
          'Back of the body: 7 units',
        ],
      },
      {
        type: 'p',
        text: "If only part of the area is affected, use less. Children need smaller amounts, so follow the doctor's instructions for a child.",
      },
      { type: 'h2', text: 'Strength matters too' },
      {
        type: 'p',
        text: [
          'Steroid creams are grouped as mild, moderate, potent and very potent. The gap between them is wide: ',
          {
            text: 'a potent steroid is 100 to 150 times as strong as hydrocortisone',
            href: 'https://dermnetnz.org/topics/topical-steroid',
          },
          ', which is mild. This is why two creams that look the same should never be swapped without advice.',
        ],
      },
      {
        type: 'p',
        text: 'The part of the body matters as well. The face, groin and skin folds are more sensitive, and the strongest steroids are generally avoided there and in children.',
      },
      { type: 'h2', text: 'How often and how long' },
      {
        type: 'p',
        text: 'Steroid creams are usually applied once or twice a day. DermNet notes that after the first two or three applications, using one more than once a day brings no extra benefit. The best guide is what your doctor or pharmacist has told you.',
      },
      {
        type: 'p',
        text: [
          'US family medicine guidance advises ',
          {
            text: 'no more than three weeks at a time for the strongest steroids',
            href: 'https://aafp.org/afp/2021/0315/p337.html',
          },
          ', and no more than 12 weeks at a time for medium and high strengths. Many people need a much shorter course.',
        ],
      },
      { type: 'h2', text: 'Using it safely' },
      {
        type: 'ul',
        items: [
          'Wash your hands before you apply the cream, and again afterwards unless you are treating your hands.',
          'Apply it only to the affected skin.',
          'Do not put it on cuts or open wounds.',
          'Do not cover it with a dressing unless you were told to.',
          'Do not share it, and never use it to lighten the skin.',
        ],
      },
      { type: 'h2', text: 'Side effects to know about' },
      {
        type: 'p',
        text: [
          'Side effects are uncommon when steroid creams are used properly under medical supervision. Long use of a strong cream can cause thin skin, stretch marks, easy bruising and visible blood vessels. ',
          {
            text: 'Thinning can be very difficult to see in brown or black skin',
            href: 'https://www.gov.uk/guidance/topical-corticosteroids-and-withdrawal-reactions',
          },
          ', so do not rely on appearance alone.',
        ],
      },
      { type: 'h2', text: 'Stopping after long use' },
      {
        type: 'p',
        text: 'A few people have a withdrawal reaction after they stop a strong steroid they used often or for a long time. The skin may burn, sting, itch intensely or peel, and the colour change can spread beyond the treated area. On darker skin this may look like darkening or greying instead of redness.',
      },
      {
        type: 'p',
        text: 'These reactions are thought to be rare. If you have used a steroid cream for a long time, talk to your doctor before you stop. If symptoms come back within two weeks of stopping, get advice before you start the cream again.',
      },
    ],
    sources: [
      {
        label: 'Topical corticosteroids: choice and application, American Family Physician, 2021',
        href: 'https://aafp.org/afp/2021/0315/p337.html',
      },
      { label: 'Topical steroid, DermNet', href: 'https://dermnetnz.org/topics/topical-steroid' },
      {
        label: 'Topical corticosteroids and withdrawal reactions, UK government guidance',
        href: 'https://www.gov.uk/guidance/topical-corticosteroids-and-withdrawal-reactions',
      },
      {
        label: 'How and when to use clobetasone, NHS',
        href: 'https://www.nhs.uk/medicines/clobetasone/how-and-when-to-use-clobetasone',
      },
    ],
    note: 'This information is for general education and does not replace advice from your doctor or pharmacist.',
  },
  {
    slug: 'why-acne-treatments-are-combined',
    title: 'Why acne treatments are often combined',
    excerpt:
      'Acne has more than one cause. Current guidelines favour treatments that work in different ways together.',
    category: 'Science',
    date: '2026-12-28',
    author: 'Diplo Pharma International',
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
        text: 'Many people with acne are given two active ingredients instead of one, sometimes in a single tube. That does not mean the acne is severe. It reflects how acne forms.',
      },
      { type: 'h2', text: 'More than one cause' },
      {
        type: 'p',
        text: 'A spot starts when a pore becomes blocked with oil and dead skin cells. Bacteria grow inside it, and the skin around it becomes inflamed. A single ingredient rarely deals with all of these steps.',
      },
      { type: 'h2', text: 'What each ingredient does' },
      {
        type: 'ul',
        items: [
          [
            { text: 'Retinoids', bold: true },
            ', such as adapalene and tretinoin, help keep pores clear and calm inflammation. Guidance for doctors calls them ',
            {
              text: 'cornerstone treatments',
              href: 'https://www.aafp.org/pubs/afp/issues/2025/1100/practice-guidelines-acne-management.html',
            },
            '.',
          ],
          [
            { text: 'Benzoyl peroxide', bold: true },
            ' ',
            {
              text: 'reduces the amount of bacteria on the skin',
              href: 'https://www.nhs.uk/medicines/benzoyl-peroxide/common-questions-about-benzoyl-peroxide/',
            },
            ' and helps improve spots.',
          ],
          [
            { text: 'Topical antibiotics', bold: true },
            ', such as clindamycin, act on bacteria and inflammation.',
          ],
        ],
      },
      { type: 'h2', text: 'Why antibiotics are not used alone' },
      {
        type: 'p',
        text: [
          'When bacteria meet the same antibiotic again and again, the ones that survive become harder to treat. For this reason, guidance says a topical antibiotic should not be the only acne treatment. ',
          {
            text: 'Adding benzoyl peroxide helps prevent antibiotic resistance',
            href: 'https://www.aafp.org/pubs/afp/issues/2025/1100/practice-guidelines-acne-management.html',
          },
          '.',
        ],
      },
      {
        type: 'p',
        text: 'The same idea applies to antibiotic tablets. They are used for moderate to severe acne together with benzoyl peroxide and other creams or gels.',
      },
      { type: 'h2', text: 'Not every pair can be mixed' },
      {
        type: 'p',
        text: 'Adapalene can be used with benzoyl peroxide. Tretinoin breaks down when benzoyl peroxide is present, so the two may need to be applied at different times of day. A product that combines ingredients in one tube also makes a routine easier to follow. Ask your doctor or pharmacist before you add a second treatment yourself.',
      },
      { type: 'h2', text: 'Give it time' },
      {
        type: 'p',
        text: [
          'The American Academy of Dermatology says you should ',
          {
            text: 'notice some improvement in four to six weeks',
            href: 'https://www.aad.org/public/diseases/acne/diy/wont-clear',
          },
          ' if a treatment works for you. Clearing can take two to three months or longer. Stopping after a week or two is a common reason for thinking a treatment has failed.',
        ],
      },
      { type: 'h2', text: 'Tips for daily use' },
      {
        type: 'ul',
        items: [
          'Spread a thin layer over all the skin that tends to break out, not only on the spots.',
          'Wash your face twice a day and after sweating. Washing more often can irritate the skin.',
          'Do not scrub.',
          'Expect some dryness or stinging. A moisturiser can help.',
          'Use sunscreen every day.',
          'Keep benzoyl peroxide away from your eyes, and from hair, clothes and towels, because it can bleach them.',
        ],
      },
      { type: 'h2', text: 'When to see a doctor' },
      {
        type: 'p',
        text: 'See a doctor if you have deep, painful lumps, because these can leave scars. Get advice too if a pharmacy treatment has not cleared your acne, or if acne is affecting how you feel. If you are pregnant or planning a pregnancy, check with your doctor before using any acne treatment.',
      },
    ],
    sources: [
      {
        label: 'Acne management: practice guidelines, American Family Physician, 2025',
        href: 'https://www.aafp.org/pubs/afp/issues/2025/1100/practice-guidelines-acne-management.html',
      },
      {
        label: 'Common questions about benzoyl peroxide, NHS',
        href: 'https://www.nhs.uk/medicines/benzoyl-peroxide/common-questions-about-benzoyl-peroxide/',
      },
      {
        label: 'How and when to use benzoyl peroxide, NHS',
        href: 'https://www.nhs.uk/medicines/benzoyl-peroxide/how-and-when-to-use-benzoyl-peroxide/',
      },
      {
        label: "When acne won't clear, American Academy of Dermatology",
        href: 'https://www.aad.org/public/diseases/acne/diy/wont-clear',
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
    author: 'Diplo Pharma International Newsroom',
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
        text: 'Diplo Pharma International has entered a multi-year research collaboration focused on the immune pathways behind chronic inflammatory disease.',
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
