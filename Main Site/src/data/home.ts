import type { IconItem, ImageRef, ResponsibilityPillar } from '@/types/content'
import type { IconName } from '@/lib/icons'

// Copy for the Home page. TODO: confirm all copy and claims with Diplopharma.

export const homeHero = {
  eyebrow: 'Science-led pharmaceuticals', // TODO: confirm eyebrow copy
  title: 'Advancing medicine.\nImproving lives.',
  body: 'We turn rigorous science into medicines that help people live longer, healthier lives, in partnership with the clinicians and communities we serve.',
  primary: { label: 'Explore our science', to: '/science' },
  secondary: { label: 'Discover our pipeline', to: '/pipeline' },
  // Background slideshow, shown in this order.
  images: [
    {
      src: '/images/hero-lab.webp',
      avif: '/images/hero-lab.avif',
      width: 1200,
      height: 1500,
      alt: 'Scientist looking through a microscope in a bright laboratory',
      hint: 'Hero photo — scientist in a bright lab',
      art: 'molecule',
    },
    {
      src: '/images/hero-2.webp',
      avif: '/images/hero-2.avif',
      width: 2880,
      height: 1504,
      alt: '', // TODO: describe what hero-2 shows
      hint: 'Hero photo 2',
      art: 'molecule',
    },
    {
      src: '/images/hero-3.webp',
      avif: '/images/hero-3.avif',
      width: 1280,
      height: 1033,
      alt: 'Modern facility building with a green metal facade, tree-lined lawn and gated entrance',
      hint: 'Hero photo 3',
      art: 'molecule',
    },
    {
      src: '/images/hero-4.webp',
      avif: '/images/hero-4.avif',
      width: 1600,
      height: 891,
      alt: 'Facility entrance with a perforated metal screen, green cladding and a young tree under a blue sky',
      hint: 'Hero photo 4',
      art: 'molecule',
    },
  ] satisfies ImageRef[],
}

export const whoWeAre = {
  eyebrow: 'Who We Are',
  title: 'Transforming scientific discovery into meaningful care.',
  body: 'Diplopharma brings together scientists, clinicians and manufacturing experts with one shared purpose: to translate what we learn about disease into medicines people can rely on. We work carefully, publish openly and measure success by what changes for patients.',
  cta: { label: 'About the company', to: '/about' },
  caption: 'Advancing global health',
  image: {
    src: '/images/about-lab.webp',
    avif: '/images/about-lab.avif',
    width: 1200,
    height: 1500,
    alt: 'Glass ampoules moving through an automated pharmaceutical filling line',
    hint: 'Who we are — manufacturing line',
    art: 'petri',
  },
}

export const values: { icon: IconName; title: string; body: string }[] = [
  { icon: 'flask', title: 'Science', body: 'Evidence guides every decision we make.' },
  { icon: 'scale', title: 'Balance', body: 'We weigh benefit and risk with care.' },
  { icon: 'repeat', title: 'Consistency', body: 'Quality that holds, batch after batch.' },
  { icon: 'trophy', title: 'Results', body: 'Progress measured by patient outcomes.' },
]

export const valuesHeading = {
  eyebrow: 'What Guides Us',
  title: 'Four values behind\nevery decision.',
}

export const impactHeading = {
  eyebrow: 'Our Impact',
  title: 'Science with impact\nat scale.',
}

export const beyondMedicine = ['Beyond', 'Medicine.']

export const rdIntro = {
  eyebrow: 'Research & Development',
  title: 'Turning possibility into the next generation of medicine.',
  body: 'Our R&D model connects curiosity-driven biology with disciplined development, so promising ideas move quickly and safely toward patients.',
  items: [
    {
      icon: 'microscope',
      title: 'Discovery Research',
      body: 'Finding the biology that drives disease.',
    },
    {
      icon: 'testTubes',
      title: 'Clinical Development',
      body: 'Testing new medicines with rigor and care.',
    },
    {
      icon: 'target',
      title: 'Precision Medicine',
      body: 'Matching therapies to the right patients.',
    },
    {
      icon: 'cpu',
      title: 'Digital & AI Research',
      body: 'Using data to make better decisions faster.',
    },
  ] satisfies IconItem[],
  cta: { label: 'Our R&D approach', to: '/science' },
  image: {
    src: '/images/rd-pipette.webp',
    avif: '/images/rd-pipette.avif',
    width: 1000,
    height: 1250,
    alt: 'Scientist pipetting samples into a rack of tubes',
    hint: 'Photo — scientist at a microscope',
    art: 'petri',
  } satisfies ImageRef,
}

export const focusAreas = {
  eyebrow: 'Where We Focus',
  title: 'Focused on the health challenges that matter most.',
  body: 'We concentrate our science where unmet need is greatest and where our expertise can make a real difference.',
  cta: { label: 'All therapeutic areas', to: '/therapeutic-areas' },
  items: [
    { icon: 'scan', title: 'Screening', body: 'Earlier detection through better diagnostics.' },
    { icon: 'gauge', title: 'Metabolic Health', body: 'Diabetes, obesity and liver disease.' },
    { icon: 'shieldPlus', title: 'Immunology', body: 'Restoring balance to the immune system.' },
    { icon: 'brain', title: 'Neuroscience', body: 'Disorders of the brain and nervous system.' },
    { icon: 'dna', title: 'Rare Diseases', body: 'Answers for small, overlooked communities.' },
    { icon: 'bug', title: 'Infectious Diseases', body: 'Resistant and emerging infections.' },
  ] satisfies IconItem[],
}

export const pipelineTeaser = {
  eyebrow: 'Our Portfolio',
  title: 'Made in Sri Lanka, one batch at a time.',
  body: 'Our skin care range is available today. Our medicines are being developed at our new Mawanella facility.',
  cta: { label: 'View our portfolio', to: '/pipeline' },
}

export const storiesHeading = {
  eyebrow: 'Patient Stories',
  title: 'Behind every breakthrough is a person waiting for something better.',
}

export const responsibilityHome = {
  eyebrow: 'Responsibility',
  title: 'Better health should create a better future.',
  cta: { label: 'Our commitments', to: '/responsibility' },
  pillars: [
    {
      id: 'access',
      icon: 'handHeart',
      title: 'Access to Medicine',
      body: 'We work with governments, NGOs and local partners so our medicines reach people regardless of where they live or what they earn.',
      art: 'capsule',
    },
    {
      id: 'sustainable',
      icon: 'leaf',
      title: 'Sustainable Operations',
      body: 'From lab to factory, we are cutting energy, water and waste, and designing greener chemistry into our processes.',
      art: 'bubbles',
    },
    {
      id: 'ethics',
      icon: 'shield',
      title: 'Ethical Business',
      body: 'Integrity guides how we research, sell and partner. We hold ourselves and our suppliers to clear, published standards.',
      art: 'petri',
    },
    {
      id: 'equity',
      icon: 'users',
      title: 'Health Equity',
      body: 'We design studies and programs that include communities too often left out of medical research.',
      art: 'molecule',
    },
  ] satisfies ResponsibilityPillar[],
}

export const insightsHeading = {
  eyebrow: 'Insights',
  title: 'Ideas shaping the future of healthcare.',
  cta: { label: 'View all insights', to: '/news' },
}

export const faqHeading = {
  eyebrow: 'FAQ',
  title: 'Have questions?\nWe have answers.',
  body: 'Can’t find what you’re looking for? Our team is happy to help.',
  cta: { label: 'Contact us', to: '/contact' },
}

export const finalCta = {
  title: 'The next medical breakthrough starts with a question.',
  body: 'Whether you are a researcher, a clinician or a potential partner, we would love to hear from you.',
  primary: { label: 'Explore our science', to: '/science' },
  secondary: { label: 'Partner With Us', to: '/partner' },
  image: {
    src: '/images/cta-glass.webp',
    avif: '/images/cta-glass.avif',
    width: 2000,
    height: 1000,
    alt: '',
    hint: 'Banner render — soft blue cells and bubbles',
    art: 'cells',
  } satisfies ImageRef,
}
