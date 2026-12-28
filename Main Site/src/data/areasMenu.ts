// Edit menu text here: it updates desktop, tablet and phone.
import { FlaskConical, ListChecks, Pill, Sparkles, Stethoscope } from 'lucide-react'

export const areasMenuHeadings = {
  mainAreas: 'Main areas',
  therapeuticAreas: 'Our therapeutic areas',
  learnMore: 'Learn more',
}

export const plannedLabel = 'Planned'

export const mainAreas = [
  {
    label: 'Cosmetic',
    to: '/therapeutic-areas/cosmetic',
    icon: Sparkles,
    short: 'Our dermatology skin care range, made in Mawanella.',
    planned: false,
  },
  {
    label: 'Pharmaceutical',
    to: '/therapeutic-areas/pharmaceutical',
    icon: Pill,
    short: 'Medicines planned for our new plant in Mawanella.',
    planned: true,
  },
]

export const learnMore = [
  { label: 'Our science', to: '/science', icon: FlaskConical },
  { label: 'Pipeline', to: '/pipeline', icon: ListChecks },
  { label: 'Healthcare professionals', to: '/hcp', icon: Stethoscope },
]

/** Feature card, shown in the desktop menu only. */
export const featureCard = {
  text: 'Dermatology-led care, made in Mawanella, Sri Lanka.',
  button: { label: 'Explore all areas', to: '/therapeutic-areas' },
  link: { label: 'View pipeline →', to: '/pipeline' },
}

/** Links under the groups. The phone and tablet menu shows only `allAreas`. */
export const footerLinks = {
  allAreas: { label: 'All therapeutic areas ›', to: '/therapeutic-areas' },
  pipeline: { label: 'Pipeline ›', to: '/pipeline' },
}
