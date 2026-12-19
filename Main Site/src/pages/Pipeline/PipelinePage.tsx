import { PageHero } from '@/components/layout/PageHero'
import { Section } from '@/components/layout/Section'
import { Seo } from '@/components/layout/Seo'
import { CountUp } from '@/components/motion/CountUp'
import { Reveal } from '@/components/motion/Reveal'
import { CtaPanel } from '@/components/sections/CtaPanel'
import { PipelineTable } from '@/components/sections/PipelineTable'
import { disclaimers } from '@/data/site'
import { pipelineStats } from '@/data/stats'

export default function PipelinePage() {
  return (
    <>
      <Seo
        title="Our Portfolio"
        description="Diplopharma's portfolio: cosmetic and skin care products available today, and pharmaceutical products being developed for our new facility in Mawanella."
        path="/pipeline"
      />
      <PageHero
        eyebrow="Portfolio"
        title={'Our\nportfolio.'}
        body="Our cosmetic and skin care range is available today. Our pharmaceutical range is being developed for our new facility in Mawanella. Filter by area or stage, or search by product name."
        art="dna"
      >
        <div className="mx-auto mt-16 max-w-site px-gutter md:px-gutter-md">
          <dl className="grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-3 lg:grid-cols-5">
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

      <Section variant="surface" className="pt-16 md:pt-20">
        <h2 className="sr-only">Pipeline programs</h2>
        <Reveal>
          <PipelineTable />
        </Reveal>
        <p className="mt-8 max-w-3xl text-sm text-muted">
          {disclaimers.pipeline(disclaimers.pipelineDate)}
        </p>
      </Section>

      <CtaPanel
        title="Interested in our products?"
        body="Talk to us about supply, distribution and export partnerships."
        primary={{ label: 'Partner With Us', to: '/partner' }}
        secondary={{ label: 'Our science', to: '/science' }}
      />
    </>
  )
}
