import { PageHero } from '@/components/layout/PageHero'
import { Section } from '@/components/layout/Section'
import { Seo } from '@/components/layout/Seo'
import { CountUp } from '@/components/motion/CountUp'
import { Reveal } from '@/components/motion/Reveal'
import { CtaPanel } from '@/components/sections/CtaPanel'
import { PipelineSwitch } from '@/components/sections/PipelineSwitch'
import { PipelineTable } from '@/components/sections/PipelineTable'
import { disclaimers } from '@/data/site'
import { pipelineStats } from '@/data/stats'

export default function PipelinePage() {
  return (
    <>
      <Seo
        title="Pipeline"
        description="Diplo Pharma International's pipeline of medicines planned for our new pharmaceutical plant in Mawanella, Sri Lanka."
        path="/pipeline"
      />
      <PageHero
        eyebrow="Pipeline"
        title={'Progress\nyou can see.'}
        body="Medicines planned for our new pharmaceutical plant in Mawanella. Filter by therapeutic area or stage, or search by product name."
        art="dna"
      >
        <div className="mx-auto mt-16 max-w-site px-gutter md:px-gutter-md">
          <dl className="grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-3 lg:grid-cols-4">
            {pipelineStats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-1">
                <dt className="text-sm text-muted">{stat.label}</dt>
                <dd className="font-display text-3xl font-medium text-ink">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </PageHero>

      <PipelineSwitch />

      <Section id="products" variant="surface" className="scroll-mt-28 pt-16 md:pt-20">
        <h2 className="sr-only">Pipeline programs</h2>
        <Reveal amount={0.01}>
          <PipelineTable />
        </Reveal>
        <p className="mt-8 max-w-3xl text-sm text-muted">
          {disclaimers.pipeline(disclaimers.pipelineDate)}
        </p>
      </Section>

      <CtaPanel
        title="Want to work with us?"
        body="We welcome conversations with distributors, healthcare partners and export partners."
        primary={{ label: 'Partner With Us', to: '/partner' }}
        secondary={{ label: 'Our science', to: '/science' }}
      />
    </>
  )
}
