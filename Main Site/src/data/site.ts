import type { NavItem, Office } from '@/types/content'

// TODO: confirm all company facts in this file with Diplopharma.

export const site = {
  name: 'Diplo Pharma International',
  tagline: 'Advancing medicine. Improving lives.',
  description:
    'Diplo Pharma International is a research-driven pharmaceutical company turning scientific discovery into meaningful care for patients around the world.',
  legalName: 'Diplo Pharma International (Pvt) Ltd',
  foundingYear: '[YEAR]', // TODO: confirm founding year
  email: 'info@diplopharma.com',
  landline: '+94 35 223 4662',
  phone: '+94 777 81 6662',
  careersAtsUrl: 'https://careers.diplopharma.com', // TODO: real ATS URL
  codeOfConductUrl: '/documents/code-of-conduct.pdf', // TODO: real PDF
  logoPath: '/diplo-logo.svg',
  ogImage: '/images/og-default.jpg', // TODO: add a 1200×630 share image
} as const

export const pharmacovigilance = {
  heading: 'Report a side effect',
  body: 'If you or someone you care for has experienced a side effect or adverse event after taking one of our medicines, please tell us. Every report helps keep medicines safe.',
  email: 'safety@diplopharma.com', // TODO: confirm PV mailbox
  phone: '+00 000 000 0001', // TODO: confirm 24/7 PV line
  hours: 'Available 24 hours a day, 7 days a week',
  note: 'You can also report directly to your national medicines regulator.',
}

export const mainNav: NavItem[] = [
  { label: 'Science', to: '/science' },
  { label: 'Therapeutic Areas', to: '/therapeutic-areas' },
  { label: 'Pipeline', to: '/pipeline' },
  { label: 'About', to: '/about' },
  { label: 'Careers', to: '/careers' },
]

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: 'Company',
    links: [
      { label: 'About us', to: '/about' },
      { label: 'Responsibility', to: '/responsibility' },
      { label: 'News & insights', to: '/news' },
      { label: 'Partner with us', to: '/partner' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Science',
    links: [
      { label: 'Our science', to: '/science' },
      { label: 'Therapeutic areas', to: '/therapeutic-areas' },
      { label: 'Pipeline', to: '/pipeline' },
      { label: 'Healthcare professionals', to: '/hcp' },
    ],
  },
  {
    title: 'Patients',
    links: [
      { label: 'Patient stories', to: '/patients' },
      { label: 'Report a side effect', to: '/contact#safety' },
      { label: 'Medical information', to: '/contact' },
    ],
  },
  {
    title: 'Careers',
    links: [
      { label: 'Life at Diplo Pharma International', to: '/careers' },
      { label: 'Open roles', to: '/careers#roles' },
    ],
  },
]

// TODO: replace with real profiles
export const socialLinks: { label: string; href: string }[] = [
  { label: 'Facebook', href: 'https://www.facebook.com/diplopharmainternational' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/diplopharma' },
  { label: 'X (Twitter)', href: 'https://x.com/diplopharma' },
  { label: 'YouTube', href: 'https://www.youtube.com/@diplopharma' },
  { label: 'Instagram', href: 'https://www.instagram.com/diplopharma' },
]

export const legalNav: NavItem[] = [
  { label: 'Privacy', to: '/privacy' },
  { label: 'Terms', to: '/terms' },
  { label: 'Accessibility', to: '/accessibility' },
  { label: 'Cookies', to: '/cookies' },
]

export const disclaimers = {
  medical:
    'The information on this website is for general information only and is not medical advice. Always consult a qualified healthcare professional.',
  pipelineDate: 'December 2026',
  pipeline: (date: string) =>
    `Pipeline information is as of ${date}. Products shown are in development and not yet available. Availability depends on approval by the NMRA.`,
}

// TODO: confirm all office details
export const offices: Office[] = [
  {
    name: 'Diplo Pharma International (Pvt) Ltd',
    kind: 'Headquarters',
    address: ['Siyambalapitiya', 'Mawanella 71500', 'Sri Lanka'],
    landline: '+94 35 223 4662',
    phone: '+94 777 81 6662',
    email: 'info@diplopharma.com',
    coords: [51.5072, -0.1276],
  },
  {
    name: 'Research & Innovation Centre',
    kind: 'Research',
    address: ['[Street address]', '[City, Postcode]', '[Country]'],
    phone: '+00 000 000 0002',
    email: 'research@diplopharma.com',
  },
  {
    name: 'Manufacturing Site',
    kind: 'Manufacturing',
    address: ['Siyambalapitiya', 'Mawanella 71500', 'Sri Lanka'],
    landline: '+94 35 223 4662',
    phone: '+94 777 81 6662',
  },
  {
    name: 'Regional Office — Asia Pacific',
    kind: 'Commercial office',
    address: ['[Street address]', '[City, Postcode]', '[Country]'],
    email: 'apac@diplopharma.com',
  },
]
