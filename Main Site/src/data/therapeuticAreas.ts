import type { TherapeuticArea, TherapeuticAreaSlug } from '@/types/content'

// Areas and copy from docs/areas-and-products-v3.md, Part A. Images are the earlier six, re-used for now.

export const allTherapeuticAreas: TherapeuticArea[] = [
  {
    slug: 'dermatology',
    title: 'Dermatology',
    short: 'Creams, ointments and gels for common skin conditions.',
    heading: 'Skin care that starts with the skin.',
    body: 'Skin is where Diplo began. Our dermatology range brings together trusted topical medicines for inflammation, acne, pigmentation and dry, rough skin.',
    overview: [
      'Skin conditions are common, visible and often long-lasting.',
      'Our story started with a focused dermatology range developed with dermatologists, healthcare professionals and hospital pharmacists. Our planned medicines build on that experience.',
      'The range covers topical corticosteroids, acne treatments and skin care medicines, planned for our new pharmaceutical plant in Mawanella.',
    ],
    subTopics: [
      {
        title: 'Inflammation and itch',
        body: 'Topical corticosteroids in several strengths, from mild to potent.',
        detail:
          'Topical corticosteroids in several strengths, from mild to potent, so doctors can match the medicine to the condition and the area of skin.',
        tags: ['Eczema', 'Contact dermatitis', 'Psoriasis'],
        note: 'Used for the shortest time needed, on medical advice.',
      },
      {
        title: 'Acne',
        body: 'Gels and creams with benzoyl peroxide, retinoids and clindamycin.',
        detail:
          'Gels and creams with benzoyl peroxide, retinoids, azelaic acid and clindamycin. They act on blocked pores, bacteria and inflammation.',
        tags: ['Blackheads and whiteheads', 'Inflamed spots'],
        note: 'Topical antibiotics are not used on their own, to limit resistance.',
      },
      {
        title: 'Pigmentation',
        body: 'A combination cream for uneven skin tone.',
        detail:
          "A combination cream for uneven skin tone such as melasma, for use under a doctor's supervision and alongside daily sun protection.",
        tags: ['Melasma'],
        note: 'For a diagnosed condition, not for lightening natural skin colour.',
      },
      {
        title: 'Dry and scaly skin',
        body: 'Urea, lactic acid and salicylic acid preparations.',
        detail:
          'Urea, lactic acid and salicylic acid preparations that help skin hold water and soften thick, rough scale, and a selenium sulfide scalp preparation.',
        tags: ['Very dry skin', 'Ichthyosis', 'Rough, thickened skin'],
        note: 'Urea and lactic acid help skin hold water. Salicylic acid softens thick scale.',
      },
    ],
    icon: 'handHeart',
    hotspot: { x: 24, y: 58 },
    hotspotLabel: 'Skin',
    image: {
      src: '/images/area-dermatology.webp',
      avif: '/images/area-dermatology.avif',
      width: 1600,
      height: 1000,
      alt: 'Blue cream swirl in a white arch',
      hint: 'Dermatology cream image',
      art: 'cells',
    },
    art: 'cells',
  },
  {
    slug: 'anti-infectives-antiseptics',
    hidden: true,
    title: 'Anti-infectives & Antiseptics',
    short: 'Antibiotics, antifungals and antiseptics for everyday infections.',
    heading: 'Clear treatment for common infections.',
    body: 'Infections of the skin and body are some of the most common reasons people see a doctor. We plan a broad range of topical and oral anti-infectives and antiseptics.',
    overview: [
      'The range includes topical antibiotics and antifungals, antiviral and antiparasitic creams, and oral antibiotic suspensions for children.',
      'Our antiseptic solutions, creams and ointments are planned for hospital and home use alike.',
    ],
    subTopics: [
      { title: 'Bacterial infections', body: 'Topical antibiotics and oral suspensions.' },
      {
        title: 'Fungal infections',
        body: 'Creams with clotrimazole, miconazole, terbinafine, ketoconazole and ciclopirox.',
      },
      {
        title: 'Antiseptics',
        body: 'Povidone iodine and chlorhexidine solutions, creams and ointments.',
      },
      { title: 'Parasites and viruses', body: 'Permethrin, pyrantel and acyclovir.' },
    ],
    icon: 'bug',
    hotspot: { x: 78, y: 70 },
    hotspotLabel: 'Wounds',
    image: {
      src: '/images/area-anti-infectives-antiseptics.webp',
      avif: '/images/area-anti-infectives-antiseptics.avif',
      width: 1600,
      height: 1000,
      alt: 'Blue shield with germs in a white arch',
      hint: 'Anti-infectives shield image',
      art: 'petri',
    },
    art: 'petri',
  },
  {
    slug: 'respiratory-allergy',
    title: 'Respiratory & Allergy',
    short: 'Syrups and solutions for cough, wheeze and allergy.',
    heading: 'Easier breathing for every age.',
    body: 'Coughs, asthma and allergies affect children and adults alike. We plan a range of liquid medicines that are easy to give and easy to dose.',
    overview: [
      'The range covers bronchodilators, expectorants and cough preparations, and antihistamines for allergy.',
      'Liquid forms make dosing simpler for children and for anyone who finds tablets hard to swallow.',
    ],
    subTopics: [
      { title: 'Wheeze and asthma', body: 'Salbutamol, terbutaline and theophylline solutions.' },
      { title: 'Cough and mucus', body: 'Bromhexine, guaifenesin and cough combinations.' },
      {
        title: 'Allergy',
        body: 'Antihistamines including desloratadine, fexofenadine and ketotifen.',
      },
      { title: 'Inflammation', body: 'Prednisolone oral solution.' },
    ],
    icon: 'activity',
    hotspot: { x: 37, y: 48 },
    hotspotLabel: 'Lungs',
    image: {
      src: '/images/area-respiratory-allergy.webp',
      avif: '/images/area-respiratory-allergy.avif',
      width: 1600,
      height: 1000,
      alt: 'Blue lungs in a white arch',
      hint: 'Respiratory lungs image',
      art: 'sphere',
    },
    art: 'sphere',
  },
  {
    slug: 'digestive-health',
    title: 'Digestive Health',
    short: 'Relief for constipation, heartburn and nausea.',
    heading: 'Comfort for the digestive system.',
    body: 'Digestive problems are common and uncomfortable. Our planned liquid medicines help with constipation, heartburn and nausea.',
    overview: [
      'The range includes lactulose solution, an alginate antacid suspension and domperidone syrup.',
      'Each is planned in family-friendly bottle sizes.',
    ],
    subTopics: [
      { title: 'Constipation', body: 'Lactulose solution in three bottle sizes.' },
      { title: 'Heartburn and reflux', body: 'Sodium alginate antacid suspension.' },
      { title: 'Nausea', body: 'Domperidone syrup.' },
      { title: 'Worms', body: 'Pyrantel suspension (also listed under anti-infectives).' },
    ],
    icon: 'leaf',
    hotspot: { x: 61, y: 69 },
    hotspotLabel: 'Stomach',
    image: {
      src: '/images/area-digestive-health.webp',
      avif: '/images/area-digestive-health.avif',
      width: 1600,
      height: 1000,
      alt: 'Blue stomach in a white arch',
      hint: 'Digestive stomach image',
      art: 'capsule',
    },
    art: 'capsule',
  },
  {
    slug: 'pain-fever',
    title: 'Pain & Fever',
    short: 'Syrups for fever and gels for muscle and joint pain.',
    heading: 'Relief when it is needed most.',
    body: 'Fever in children and aches in adults are part of everyday life. We plan simple, familiar medicines for both.',
    overview: [
      'The range includes paracetamol and ibuprofen syrups for fever and pain, and diclofenac and ketoprofen gels for muscles and joints.',
      'A numbing cream with lidocaine and prilocaine is also planned.',
    ],
    subTopics: [
      { title: 'Fever', body: 'Paracetamol and ibuprofen syrups.' },
      { title: 'Muscle and joint pain', body: 'Diclofenac and ketoprofen gels.' },
      { title: 'Warming relief', body: 'A diclofenac, methyl salicylate and menthol gel.' },
      { title: 'Numbing', body: 'Lidocaine and prilocaine cream.' },
    ],
    icon: 'pill',
    hotspot: { x: 75, y: 38 },
    hotspotLabel: 'Joints',
    image: {
      src: '/images/area-pain-fever.webp',
      avif: '/images/area-pain-fever.avif',
      width: 1600,
      height: 1000,
      alt: 'Thermometer and tablet in a white arch',
      hint: 'Pain and fever image',
      art: 'molecule',
    },
    art: 'molecule',
  },
  {
    slug: 'oral-care',
    title: 'Oral Care',
    short: 'Mouthwashes and oral gels for a healthy mouth.',
    heading: 'Care for a healthy mouth.',
    body: 'Good oral health supports overall health. We plan mouthwashes and gels for gums, mouth ulcers and oral thrush.',
    overview: [
      'The range covers chlorhexidine and fluoride mouthwashes, a dental gel, and treatments for mouth ulcers and oral thrush.',
      'Each is planned for our new pharmaceutical plant in Mawanella.',
    ],
    subTopics: [
      {
        title: 'Gum care',
        body: 'Chlorhexidine mouthwash and a metronidazole and chlorhexidine gel.',
      },
      { title: 'Cavity protection', body: 'Fluoride mouthwash.' },
      { title: 'Mouth ulcers', body: 'Choline salicylate oral gel.' },
      { title: 'Oral thrush', body: 'Miconazole oral gel and clotrimazole mouth paint.' },
    ],
    icon: 'shieldPlus',
    hotspot: { x: 50, y: 9 },
    hotspotLabel: 'Mouth',
    image: {
      src: '/images/area-oral-care.webp',
      avif: '/images/area-oral-care.avif',
      width: 1600,
      height: 1000,
      alt: 'Tooth and toothbrush in a white arch',
      hint: 'Oral care image',
      art: 'bubbles',
    },
    art: 'bubbles',
  },
  {
    slug: 'nutraceuticals',
    title: 'Nutraceuticals',
    short: 'Vitamin syrups and drops for the family.',
    heading: 'Everyday vitamins in liquid form.',
    body: 'We plan liquid vitamin products that are easy to measure and easy to give, for children and adults.',
    overview: [
      'The range includes multivitamin drops and a B vitamin complex syrup with folic acid and vitamin C.',
      'Each is planned for our new pharmaceutical plant in Mawanella.',
    ],
    subTopics: [
      { title: 'Multivitamin drops', body: 'Drops in a 15 ml bottle.' },
      {
        title: 'B vitamin complex',
        body: 'B vitamins with folic acid and vitamin C, as a syrup.',
      },
      { title: 'Liquid forms', body: 'Syrups and drops that are easy to measure.' },
      { title: 'Family sizes', body: 'Planned in 15 ml, 100 ml and 200 ml bottles.' },
    ],
    icon: 'sparkles',
    hotspot: { x: 50, y: 30 },
    hotspotLabel: 'Whole body',
    image: {
      src: '/images/area-nutraceuticals.webp',
      avif: '/images/area-nutraceuticals.avif',
      width: 1600,
      height: 1000,
      alt: 'Capsule with leaves in a white arch',
      hint: 'Nutraceuticals capsule image',
      art: 'capsule',
    },
    art: 'capsule',
  },
  {
    slug: 'oral-anti-infectives',
    title: 'Oral Anti-infectives',
    short: 'Oral suspensions for bacterial infections and worms.',
    heading: 'Liquid medicines for common infections.',
    body: 'We plan oral suspensions for bacterial infections and for worms.',
    overview: [
      'The range includes clarithromycin, erythromycin and azithromycin suspensions, and a pyrantel pamoate suspension.',
      'Each is planned for our new pharmaceutical plant in Mawanella.',
    ],
    subTopics: [
      { title: 'Antibiotic suspensions', body: 'Clarithromycin, erythromycin and azithromycin.' },
      { title: 'Worm treatment', body: 'Pyrantel pamoate suspension.' },
      { title: 'Oral suspensions', body: 'All four are planned as liquids taken by mouth.' },
      { title: 'Pack sizes', body: 'Planned in 10 ml, 15 ml, 20 ml and 100 ml bottles.' },
    ],
    icon: 'bug',
    hotspot: { x: 63, y: 48 },
    hotspotLabel: 'Infections',
    image: {
      src: '/images/area-oral-anti-infectives.webp',
      avif: '/images/area-oral-anti-infectives.avif',
      width: 1600,
      height: 1000,
      alt: 'Capsule, tablet and germs in a white arch',
      hint: 'Oral anti-infectives image',
      art: 'petri',
    },
    art: 'petri',
  },
]

/** The areas shown in menus, grids and filters. */
export const therapeuticAreas = allTherapeuticAreas.filter((a) => !a.hidden)

export const getArea = (slug: string): TherapeuticArea | undefined =>
  allTherapeuticAreas.find((area) => area.slug === slug)

export const areaTitle = (slug: TherapeuticAreaSlug): string => getArea(slug)?.title ?? slug
