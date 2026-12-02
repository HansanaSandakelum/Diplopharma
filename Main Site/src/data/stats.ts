import type { Stat } from '@/types/content'

// TODO: confirm every number in this file with Diplopharma.

export const heroStats: Stat[] = [
  { value: 30, suffix: '+', label: 'Markets served' },
  { value: 25, suffix: '+', label: 'Research programs' },
  { value: 10, suffix: 'M+', label: 'Patients reached' },
]

export const impactStats: Stat[] = [
  { value: 30, suffix: '+', label: 'Markets' },
  { value: 1500, suffix: '+', label: 'Professionals & Scientists' },
  { value: 25, suffix: '+', label: 'Active Research Programs' },
  { value: 10, suffix: 'M+', label: 'Patients Reached' },
]

export const pipelineStats: Stat[] = [
  { value: 40, suffix: '+', label: 'Therapies in development' },
  { value: 12, suffix: '+', label: 'Phase 1' },
  { value: 10, suffix: '+', label: 'Phase 2' },
  { value: 8, suffix: '+', label: 'Phase 3' },
  { value: 4, suffix: '+', label: 'Regulatory review' },
]

export const peopleStats: Stat[] = [
  { value: 150, suffix: '+', label: 'Scientists & Clinicians' },
  { value: 20, suffix: '+', label: 'Collaborative Partnerships' },
  { value: 40, suffix: '%+', label: 'Cross-functional projects' },
]

export const responsibilityStats: Stat[] = [
  { value: 35, suffix: '%', label: 'Renewable electricity across our sites' },
  { value: 18, suffix: '', label: 'Access programs in low- and middle-income countries' },
  { value: 100, suffix: '%', label: 'Employees trained on our code of conduct each year' },
  { value: 22, suffix: '%', label: 'Reduction in water use per unit produced since baseline' },
]
