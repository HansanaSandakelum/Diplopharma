import type { Job } from '@/types/content'

// TODO: confirm with Diplopharma — replace with live vacancies (or feed from the ATS).
const ATS = 'https://careers.diplopharma.com/apply' // TODO: real ATS base URL

export const jobs: Job[] = [
  {
    slug: 'senior-scientist-oncology-biology',
    title: 'Senior Scientist, Oncology Biology',
    department: 'Research & Development',
    location: '[City], [Country]',
    type: 'Full-time',
    posted: '2026-11-20',
    summary:
      'Lead experiments that uncover how tumors interact with their surroundings, and help translate those findings into new programs.',
    responsibilities: [
      'Design and run in-vitro and in-vivo studies of tumor biology',
      'Analyse single-cell and spatial datasets with computational colleagues',
      'Present findings to project teams and contribute to target selection',
    ],
    requirements: [
      'PhD in cancer biology, immunology or a related field',
      'Hands-on experience with tumor models',
      'Clear written and spoken communication',
    ],
    applyUrl: `${ATS}/senior-scientist-oncology-biology`,
  },
  {
    slug: 'clinical-trial-manager',
    title: 'Clinical Trial Manager',
    department: 'Clinical Development',
    location: '[City], [Country]',
    type: 'Full-time',
    posted: '2026-11-14',
    summary:
      'Run global clinical studies from start-up to close-out, keeping patients and quality at the center.',
    responsibilities: [
      'Manage study timelines, budgets and vendors',
      'Work with sites and investigators across several countries',
      'Ensure compliance with GCP and local regulations',
    ],
    requirements: [
      'Five or more years in clinical operations',
      'Experience with Phase 2 or Phase 3 studies',
      'Strong organizational skills',
    ],
    applyUrl: `${ATS}/clinical-trial-manager`,
  },
  {
    slug: 'machine-learning-scientist',
    title: 'Machine Learning Scientist',
    department: 'Digital & AI Research',
    location: 'Remote (Europe)',
    type: 'Full-time',
    posted: '2026-11-05',
    summary: 'Build models that help chemists and biologists decide which experiments to run next.',
    responsibilities: [
      'Develop predictive models for molecular properties',
      'Partner with lab scientists to validate predictions',
      'Contribute to shared tooling and data pipelines',
    ],
    requirements: [
      'Degree in computer science, statistics or a quantitative science',
      'Experience with Python and modern ML frameworks',
      'Interest in chemistry or biology',
    ],
    applyUrl: `${ATS}/machine-learning-scientist`,
  },
  {
    slug: 'quality-assurance-specialist',
    title: 'Quality Assurance Specialist',
    department: 'Manufacturing & Quality',
    location: '[City], [Country]',
    type: 'Full-time',
    posted: '2026-10-29',
    summary:
      'Help ensure every batch we release meets the highest standards of quality and safety.',
    responsibilities: [
      'Review batch records and deviations',
      'Support internal audits and regulatory inspections',
      'Drive continuous improvement in quality systems',
    ],
    requirements: [
      'Degree in pharmacy, chemistry or life sciences',
      'Knowledge of GMP',
      'Attention to detail',
    ],
    applyUrl: `${ATS}/quality-assurance-specialist`,
  },
  {
    slug: 'pharmacovigilance-associate',
    title: 'Pharmacovigilance Associate',
    department: 'Medical & Safety',
    location: '[City], [Country]',
    type: 'Full-time',
    posted: '2026-10-21',
    summary: 'Process and assess adverse-event reports to keep patients safe.',
    responsibilities: [
      'Receive, triage and enter safety reports',
      'Support signal detection and periodic safety reports',
      'Liaise with medical information and regulatory teams',
    ],
    requirements: [
      'Life-science or healthcare degree',
      'Interest in drug safety',
      'Methodical approach',
    ],
    applyUrl: `${ATS}/pharmacovigilance-associate`,
  },
  {
    slug: 'summer-research-intern',
    title: 'Summer Research Intern',
    department: 'Research & Development',
    location: '[City], [Country]',
    type: 'Internship',
    posted: '2026-10-10',
    summary: 'Spend twelve weeks working on a real research project alongside our scientists.',
    responsibilities: [
      'Plan and run lab experiments',
      'Present your results at the end of the program',
    ],
    requirements: [
      'Currently studying a life-science degree',
      'Curiosity and willingness to learn',
    ],
    applyUrl: `${ATS}/summer-research-intern`,
  },
]

export const getJob = (slug: string): Job | undefined => jobs.find((job) => job.slug === slug)
