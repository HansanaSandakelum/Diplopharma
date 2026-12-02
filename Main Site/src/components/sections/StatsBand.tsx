import { GlassArt } from '@/components/art/GlassArt'
import { Section } from '@/components/layout/Section'
import { CountUp } from '@/components/motion/CountUp'
import { Float } from '@/components/motion/Float'
import { Reveal } from '@/components/motion/Reveal'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { impactHeading } from '@/data/home'
import { impactStats } from '@/data/stats'
import { cn } from '@/lib/cn'

// Asymmetric placement on large screens; a simple 2-column grid below that.
const placement = [
  'lg:col-start-8 lg:col-span-5 lg:row-start-1',
  'lg:col-start-1 lg:col-span-4 lg:row-start-2 lg:mt-24',
  'lg:col-start-5 lg:col-span-4 lg:row-start-2 lg:mt-48',
  'lg:col-start-9 lg:col-span-4 lg:row-start-2 lg:mt-12',
]

export function StatsBand() {
  return (
    <Section variant="tint" className="overflow-hidden">
      <Float
        className="pointer-events-none absolute top-16 -right-40 hidden w-[380px] opacity-90 md:block lg:-right-28"
        duration={8}
      >
        <GlassArt name="bubbles" />
      </Float>

      <div className="relative grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12 lg:gap-y-0">
        <div className="col-span-2 lg:col-span-6 lg:row-start-1">
          <Reveal y={12}>
            <Eyebrow className="mb-5">{impactHeading.eyebrow}</Eyebrow>
          </Reveal>
          <SplitHeading text={impactHeading.title} />
        </div>
        {impactStats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08} className={cn('col-span-1', placement[i])}>
            <div className="border-t border-brand-300/70 pt-5">
              <p className="font-display text-[clamp(2.5rem,6.5vw,5.75rem)] leading-none font-medium tracking-[-0.04em] text-ink">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-ink-soft">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
