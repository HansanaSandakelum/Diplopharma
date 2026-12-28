// Edit menu text here: it updates desktop, tablet and phone.
import { FileCheck, FlaskConical, PackageCheck, PackageX, type LucideIcon } from 'lucide-react'
import { cosmeticGroups, cosmeticPhases, type CosmeticPhase } from '@/data/cosmetics'
import { pipeline } from '@/data/pipeline'
import { therapeuticAreas } from '@/data/therapeuticAreas'

const PIPELINE_PATH = '/pipeline'
const COSMETIC_PATH = '/pipeline/cosmetic'

export const headings = {
  areas: 'Pharmaceutical pipeline',
  cosmetic: 'Cosmetic products',
  stages: 'Stages',
}

const developmentCount = pipeline.filter((p) => p.phase === 'development').length

export const featureCard = {
  text: `Two pipelines: ${developmentCount} medicines in development for our new pharmaceutical plant, and our cosmetic range made in Mawanella.`,
  button: { label: 'Pharmaceutical pipeline', to: PIPELINE_PATH },
  link: { label: 'Cosmetic products →', to: COSMETIC_PATH },
}

/** Pharmaceutical only: visible areas that have products. Counts use the same rule as the area filter in PipelineTable. */
export const pipelineAreas = therapeuticAreas
  .map(({ slug, title, icon }) => ({
    slug,
    title,
    icon,
    to: `${PIPELINE_PATH}?area=${slug}`,
    count: pipeline.filter((p) => p.area === slug || p.alsoIn?.includes(slug)).length,
  }))
  .filter((area) => area.count > 0)

/** Cosmetic only: groups that have products. A new group appears here once it has some. */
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

const stageDetails: Record<CosmeticPhase, { icon: LucideIcon; short: string; to: string }> = {
  development: {
    icon: FlaskConical,
    short: 'Being developed.',
    to: `${PIPELINE_PATH}?stage=development`,
  },
  registration: {
    icon: FileCheck,
    short: 'Submitted for approval.',
    to: `${PIPELINE_PATH}?stage=registration`,
  },
  'out-of-stock': { icon: PackageX, short: 'Cosmetic products only.', to: COSMETIC_PATH },
  available: { icon: PackageCheck, short: 'On sale now.', to: COSMETIC_PATH },
}

export const stages = cosmeticPhases.map(({ id, label }) => ({ label, ...stageDetails[id] }))

export const countLabel = (n: number) => `${n} products`

export const footerLinks = {
  pharma: { label: 'Pharmaceutical pipeline >', to: PIPELINE_PATH },
  cosmetic: { label: 'Cosmetic products >', to: COSMETIC_PATH },
}
