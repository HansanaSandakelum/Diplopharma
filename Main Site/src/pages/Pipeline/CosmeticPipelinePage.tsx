import { PageHero } from '@/components/layout/PageHero'
import { Section } from '@/components/layout/Section'
import { Seo } from '@/components/layout/Seo'
import { CountUp } from '@/components/motion/CountUp'
import { Reveal } from '@/components/motion/Reveal'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { CosmeticProductTable } from '@/components/sections/CosmeticProductTable'
import { CtaPanel } from '@/components/sections/CtaPanel'
import { PipelineSwitch } from '@/components/sections/PipelineSwitch'
import { cosmeticGroups } from '@/data/cosmetics'

/** Only groups that have products. A new group appears here once it has some. */
const groups = cosmeticGroups.flatMap((group) =>
  'products' in group && group.products.length > 0 ? [group] : [],
)
const products = groups.flatMap((group) => group.products)

const stats = [
  { label: 'Products', value: products.length },
  { label: 'Skin need groups', value: groups.length },
  { label: 'Available now', value: products.filter((p) => p.phase === 'available').length },
]

export default function CosmeticPipelinePage() {
  return (
    <>
      <Seo
        title="Cosmetic products"
        description="Diplo Pharma's cosmetic skin care range, made in our certified cosmetics unit in Mawanella, Sri Lanka."
        path="/pipeline/cosmetic"
      />
      <PageHero
        eyebrow="Pipeline"
        title={'Cosmetic\nproducts.'}
        body="Our dermatology skin care range, made in our cosmetics unit in Mawanella. Products are grouped by skin need."
        art="dna"
      >
        <div className="mx-auto mt-16 max-w-site px-gutter md:px-gutter-md">
          <dl className="grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-3 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-1">
                <dt className="text-sm text-muted">{stat.label}</dt>
                <dd className="font-display text-3xl font-medium text-ink">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </PageHero>

      <PipelineSwitch />

      {groups.map((group) => (
        <Section
          key={group.slug}
          id={group.slug}
          variant="surface"
          className="scroll-mt-28 pt-16 md:pt-20"
        >
          <SplitHeading text={group.title} />
          <Reveal>
            <CosmeticProductTable
              products={group.products}
              groupTitle={group.title}
              groupTo={`/therapeutic-areas/cosmetic/${group.slug}`}
            />
          </Reveal>
        </Section>
      ))}

      <CtaPanel
        title="Want to work with us?"
        body="We welcome conversations with distributors, healthcare partners and export partners."
        primary={{ label: 'Partner With Us', to: '/partner' }}
        secondary={{ label: 'Our science', to: '/science' }}
      />
    </>
  )
}
