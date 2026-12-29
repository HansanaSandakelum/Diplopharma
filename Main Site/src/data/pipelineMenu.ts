// Edit menu text here: it updates desktop, tablet and phone.
import {
  FileCheck,
  FlaskConical,
  PackageCheck,
  Pill,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import { cosmeticGroups, cosmeticProducts } from '@/data/cosmetics'
import { phases, pipeline } from '@/data/pipeline'
import { therapeuticAreas } from '@/data/therapeuticAreas'
import type { Phase } from '@/types/content'

const PIPELINE_PATH = '/pipeline'
const COSMETIC_PATH = '/pipeline/cosmetic'

export const headings = {
  mainAreas: 'Main areas',
  areas: 'Pharmaceutical areas',
  cosmetic: 'Cosmetic products',
  stages: 'Stages',
}

const developmentCount = pipeline.filter((p) => p.phase === 'development').length

export const featureCard = {
  text: `Two pipelines: ${developmentCount} medicines in development for our new pharmaceutical plant, and our cosmetic range made in Mawanella.`,
  button: { label: 'Pharmaceutical pipeline', to: PIPELINE_PATH },
  link: { label: 'Cosmetic products →', to: COSMETIC_PATH },
}

export const countLabel = (n: number) => `${n} products`

/** The two pipelines. Planned ones show the `plannedLabel` badge from areasMenu.ts. */
export const pipelineMainAreas = [
  {
    label: 'Cosmetic',
    to: COSMETIC_PATH,
    icon: Sparkles,
    short: `Our skin care range · ${countLabel(cosmeticProducts.length)}`,
    planned: false,
  },
  {
    label: 'Pharmaceutical',
    to: PIPELINE_PATH,
    icon: Pill,
    short: `For our new plant · ${countLabel(pipeline.length)}`,
    planned: true,
  },
]

/** Pharmaceutical only: visible areas that have products. Counts use the same rule as the area filter in PipelineTable. */
export const pipelineAreas = therapeuticAreas
  .map(({ slug, title, icon }) => ({
    slug,
    title,
    icon,
    to: `${PIPELINE_PATH}?area=${slug}#products`,
    count: pipeline.filter((p) => p.area === slug || p.alsoIn?.includes(slug)).length,
  }))
  .filter((area) => area.count > 0)

/** Cosmetic only: groups that have products. Not shown in the desktop menu; kept for the phone menu. */
export const cosmeticGroupsMenu = cosmeticGroups.flatMap((group) =>
  'products' in group && group.products.length > 0
    ? [
        {
          slug: group.slug,
          title: group.title,
          icon: group.icon,
          to: `${COSMETIC_PATH}#${group.slug}`,
          count: group.products.length,
        },
      ]
    : [],
)

const stageDetails: Record<Phase, { icon: LucideIcon; short: string; to: string }> = {
  development: {
    icon: FlaskConical,
    short: 'Being developed.',
    to: `${PIPELINE_PATH}?stage=development#products`,
  },
  registration: {
    icon: FileCheck,
    short: 'Submitted for approval.',
    to: `${PIPELINE_PATH}?stage=registration#products`,
  },
  available: { icon: PackageCheck, short: 'On sale now.', to: COSMETIC_PATH },
}

export const stages = phases.map(({ id, label }) => ({ label, ...stageDetails[id] }))

export const footerLinks = {
  pharma: { label: 'Pharmaceutical pipeline >', to: PIPELINE_PATH },
  cosmetic: { label: 'Cosmetic products >', to: COSMETIC_PATH },
}
