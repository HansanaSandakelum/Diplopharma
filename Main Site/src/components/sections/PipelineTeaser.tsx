import { DotField } from '@/components/art/DotField'
import { Section, SectionHeader } from '@/components/layout/Section'
import { CountUp } from '@/components/motion/CountUp'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { Button } from '@/components/ui/Button'
import { pipelineTeaser } from '@/data/home'
import { pipelineStats } from '@/data/stats'

export function PipelineTeaser() {
  const [total, ...phases] = pipelineStats
  return (
    <Section variant="night" className="isolate overflow-hidden">
      <DotField className="-z-10 opacity-60" density={0.6} />
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader
            tone="dark"
            eyebrow={pipelineTeaser.eyebrow}
            title={pipelineTeaser.title}
            body={pipelineTeaser.body}
          />
          <Button to={pipelineTeaser.cta.to} variant="light" arrow className="mt-10">
            {pipelineTeaser.cta.label}
          </Button>
        </div>
        <div className="lg:col-span-7">
          <div className="rounded-[var(--radius-card)] border border-white/10 bg-night-2/70 p-8 backdrop-blur md:p-10">
            <p className="font-display text-[clamp(3.5rem,9vw,7rem)] leading-none font-medium tracking-[-0.04em] text-white">
              <CountUp value={total.value} suffix={total.suffix} />
            </p>
            <p className="mt-3 text-brand-200">{total.label}</p>
            <Stagger
              as="ul"
              className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-4"
            >
              {phases.map((stat) => (
                <StaggerItem as="li" key={stat.label} className="bg-night-2 p-5">
                  <p className="font-display text-3xl font-medium text-white">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-brand-200">{stat.label}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </Section>
  )
}
