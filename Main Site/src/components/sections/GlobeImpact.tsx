import { lazy, Suspense } from 'react'
import { Section, SectionHeader } from '@/components/layout/Section'
import { Float } from '@/components/motion/Float'
import { Reveal } from '@/components/motion/Reveal'
import { IconChip } from '@/components/ui/IconChip'
import { globeImpact } from '@/data/science'
import { cn } from '@/lib/cn'

// The canvas globe is split into its own chunk and only fetched when this section renders.
const Globe = lazy(() => import('@/components/art/Globe').then((m) => ({ default: m.Globe })))

const calloutPositions = [
  'lg:top-[12%] lg:-left-4',
  'lg:top-[42%] lg:-right-10',
  'lg:bottom-[8%] lg:left-[6%]',
]

export function GlobeImpact() {
  return (
    <Section variant="surface" className="overflow-hidden">
      <SectionHeader eyebrow={globeImpact.eyebrow} title={globeImpact.title} align="center" />
      <div className="relative mx-auto mt-14 max-w-[640px]">
        <Reveal>
          <Suspense fallback={<div className="aspect-square w-full rounded-full bg-brand-50" />}>
            <Globe locations={globeImpact.locations} />
          </Suspense>
        </Reveal>
        <ul className="mt-8 grid gap-3 sm:grid-cols-3 lg:mt-0 lg:block">
          {globeImpact.callouts.map((callout, i) => (
            <li key={callout.title} className={cn('lg:absolute lg:w-64', calloutPositions[i])}>
              <Reveal delay={0.2 + i * 0.12}>
                <Float duration={7 + i} delay={i * 0.8} distance={6} rotate={0}>
                  <div className="glass flex items-start gap-3 rounded-2xl p-4 shadow-glass">
                    <IconChip icon={callout.icon} />
                    <div>
                      <h3 className="font-sans text-base font-semibold">{callout.title}</h3>
                      <p className="mt-0.5 text-sm text-ink-soft">{callout.body}</p>
                    </div>
                  </div>
                </Float>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
