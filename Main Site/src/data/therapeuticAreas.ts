import type { TherapeuticArea, TherapeuticAreaSlug } from '@/types/content'

// TODO: confirm with Diplopharma which therapeutic areas the company actually works in.

export const therapeuticAreas: TherapeuticArea[] = [
  {
    slug: 'oncology',
    title: 'Oncology',
    short: 'Precision approaches to hard-to-treat cancers.',
    heading: 'Redefining how we understand cancer.',
    body: 'Every tumor is different. We study how cancer cells interact with the tissue around them, so we can design therapies that reach the right target in the right patient.',
    overview: [
      'Cancer is not one disease but hundreds, each shaped by its own biology. Our oncology teams start from that complexity rather than working around it.',
      'We combine tumor biology, biomarker science and clinical insight to find patients most likely to benefit, earlier in development.',
    ],
    subTopics: [
      {
        title: 'Tumor microenvironment',
        body: 'Mapping how immune, stromal and cancer cells communicate inside a tumor.',
      },
      {
        title: 'Cellular heterogeneity',
        body: 'Understanding why cells in the same tumor respond differently to treatment.',
      },
      {
        title: 'Signaling pathways',
        body: 'Identifying the molecular switches that drive uncontrolled growth.',
      },
      {
        title: 'Biomarker discovery',
        body: 'Finding measurable signals that guide who should receive which therapy.',
      },
    ],
    icon: 'ribbon',
    hotspot: { x: 37, y: 48 },
    hotspotLabel: 'Lungs',
    image: {
      src: '/images/area-oncology.webp',
      avif: '/images/area-oncology.avif',
      width: 1600,
      height: 1000,
      alt: 'Fluorescence microscopy of cancer cells stained purple and blue',
      hint: 'Oncology lab photo',
      art: 'cells',
    },
    art: 'cells',
  },
  {
    slug: 'cardiovascular',
    title: 'Cardiovascular',
    short: 'Protecting the heart and the vessels that serve it.',
    heading: 'Keeping more hearts healthy for longer.',
    body: 'Cardiovascular disease remains the leading cause of death worldwide. We focus on the biology that links inflammation, lipids and vascular damage.',
    overview: [
      'Heart and vascular disease often develop silently for years. We look for ways to detect and treat the underlying drivers before damage is done.',
      'Our programs explore lipid metabolism, vascular inflammation and heart-failure biology.',
    ],
    subTopics: [
      {
        title: 'Lipid metabolism',
        body: 'How the body handles cholesterol and fats over a lifetime.',
      },
      {
        title: 'Vascular inflammation',
        body: 'The role of the immune system in damaging artery walls.',
      },
      {
        title: 'Heart failure',
        body: 'Supporting the heart muscle when it can no longer keep up.',
      },
      { title: 'Thrombosis', body: 'Preventing harmful clots without raising bleeding risk.' },
    ],
    icon: 'heartPulse',
    hotspot: { x: 54, y: 53 },
    hotspotLabel: 'Heart',
    image: {
      src: '/images/area-cardiovascular.webp',
      avif: '/images/area-cardiovascular.avif',
      width: 1600,
      height: 1000,
      alt: 'Stethoscope resting on a green clinical blanket',
      hint: 'Cardiology clinic photo',
      art: 'sphere',
    },
    art: 'sphere',
  },
  {
    slug: 'immunology',
    title: 'Immunology',
    short: 'Restoring balance to an overactive immune system.',
    heading: 'Bringing the immune system back into balance.',
    body: 'When the immune system turns on the body it is meant to protect, the result is chronic, often painful disease. We aim to calm the response precisely.',
    overview: [
      'Autoimmune and inflammatory diseases affect hundreds of millions of people and often begin early in life.',
      'Our immunology work targets specific immune pathways to reduce inflammation while preserving the body’s defenses.',
    ],
    subTopics: [
      {
        title: 'Autoimmunity',
        body: 'Why the immune system loses tolerance to the body’s own tissues.',
      },
      { title: 'Cytokine signaling', body: 'The chemical messages that amplify inflammation.' },
      { title: 'Barrier biology', body: 'How skin and gut linings shape immune responses.' },
      { title: 'Immune memory', body: 'Resetting long-lived cells that keep disease going.' },
    ],
    icon: 'shieldPlus',
    hotspot: { x: 58, y: 29 },
    hotspotLabel: 'Lymph nodes',
    image: {
      src: '/images/area-immunology.webp',
      avif: '/images/area-immunology.avif',
      width: 1600,
      height: 1000,
      alt: 'Gloved hand drawing a dose into a syringe',
      hint: 'Immunology lab photo',
      art: 'bubbles',
    },
    art: 'bubbles',
  },
  {
    slug: 'neuroscience',
    title: 'Neuroscience',
    short: 'New answers for disorders of the brain and nerves.',
    heading: 'Learning the language of the brain.',
    body: 'Neurological and psychiatric conditions are among the least understood in medicine. We invest in the biology first, so treatments can follow.',
    overview: [
      'The brain is the most complex organ we study, and progress depends on patient insight as much as lab science.',
      'Our neuroscience teams focus on neurodegeneration, neuroinflammation and nerve pain.',
    ],
    subTopics: [
      {
        title: 'Neurodegeneration',
        body: 'Slowing the loss of nerve cells in progressive disease.',
      },
      { title: 'Neuroinflammation', body: 'How immune activity in the brain affects function.' },
      { title: 'Synaptic health', body: 'Protecting the connections that store memory and skill.' },
      { title: 'Pain pathways', body: 'Non-addictive approaches to chronic nerve pain.' },
    ],
    icon: 'brain',
    hotspot: { x: 50, y: 13 },
    hotspotLabel: 'Brain',
    image: {
      src: '/images/area-neuroscience.webp',
      avif: '/images/area-neuroscience.avif',
      width: 1600,
      height: 1000,
      alt: 'Iridescent render of a human brain on a blue background',
      hint: 'Neuroscience lab photo',
      art: 'molecule',
    },
    art: 'molecule',
  },
  {
    slug: 'metabolic-health',
    title: 'Metabolic Health',
    short: 'Tackling diabetes, obesity and liver disease.',
    heading: 'Rethinking how the body uses energy.',
    body: 'Metabolic diseases are rising in every region. We study the links between the liver, pancreas, gut and fat tissue to treat causes, not just symptoms.',
    overview: [
      'Diabetes, obesity and fatty liver disease share common biology. Understanding those links opens the door to medicines that help on several fronts.',
      'We work on insulin sensitivity, liver fibrosis and appetite regulation.',
    ],
    subTopics: [
      { title: 'Insulin signaling', body: 'Restoring how cells respond to insulin.' },
      { title: 'Liver fibrosis', body: 'Halting scarring in chronic liver disease.' },
      { title: 'Energy balance', body: 'The gut–brain signals that regulate appetite.' },
      { title: 'Kidney protection', body: 'Preventing metabolic damage to the kidneys.' },
    ],
    icon: 'gauge',
    hotspot: { x: 42, y: 67 },
    hotspotLabel: 'Liver',
    image: {
      src: '/images/area-metabolic.webp',
      avif: '/images/area-metabolic.avif',
      width: 1600,
      height: 1000,
      alt: 'Person checking their blood sugar with a glucose meter',
      hint: 'Metabolic research photo',
      art: 'capsule',
    },
    art: 'capsule',
  },
  {
    slug: 'infectious-diseases',
    title: 'Infectious Diseases',
    short: 'Staying ahead of resistant and emerging infections.',
    heading: 'Staying one step ahead of infection.',
    body: 'Drug-resistant bacteria and new viruses threaten decades of medical progress. We pursue new mechanisms that pathogens have not yet learned to evade.',
    overview: [
      'Antimicrobial resistance could undo much of modern medicine. New approaches are needed, and they must reach the people who need them most.',
      'Our infectious disease work spans resistant bacterial infections, respiratory viruses and neglected tropical diseases.',
    ],
    subTopics: [
      { title: 'Antimicrobial resistance', body: 'New mechanisms against resistant bacteria.' },
      { title: 'Respiratory viruses', body: 'Antivirals for seasonal and emerging threats.' },
      { title: 'Host response', body: 'Helping the body’s own defenses do more.' },
      { title: 'Global access', body: 'Designing medicines for low-resource settings.' },
    ],
    icon: 'bug',
    hotspot: { x: 55, y: 77 },
    hotspotLabel: 'Gut',
    image: {
      src: '/images/area-infectious.webp',
      avif: '/images/area-infectious.avif',
      width: 1600,
      height: 1000,
      alt: 'Microscopy render of blue bacteria',
      hint: 'Microbiology lab photo',
      art: 'petri',
    },
    art: 'petri',
  },
]

export const getArea = (slug: string): TherapeuticArea | undefined =>
  therapeuticAreas.find((area) => area.slug === slug)

export const areaTitle = (slug: TherapeuticAreaSlug): string => getArea(slug)?.title ?? slug
