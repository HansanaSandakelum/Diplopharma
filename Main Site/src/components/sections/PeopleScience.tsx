import { Section, SectionHeader } from '@/components/layout/Section'
import { CountUp } from '@/components/motion/CountUp'
import { Parallax } from '@/components/motion/Parallax'
import { Reveal } from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { Media } from '@/components/ui/Media'
import { peopleScience } from '@/data/science'
import { peopleStats } from '@/data/stats'

export function PeopleScience() {
  return (
    <Section variant="canvas">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeader
            eyebrow={peopleScience.eyebrow}
            title={peopleScience.title}
            body={peopleScience.body}
          />
          <Stagger as="ul" className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
            {peopleStats.map((stat) => (
              <StaggerItem as="li" key={stat.label} className="border-t border-line pt-5">
                <p className="font-display text-4xl font-medium tracking-[-0.03em] text-ink">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-sm text-ink-soft">{stat.label}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <Reveal className="lg:col-span-6">
          <Parallax offset={24} className="overflow-hidden rounded-[28px]">
            <Media image={peopleScience.image} className="aspect-[5/4] w-full" />
          </Parallax>
        </Reveal>
      </div>
    </Section>
  )
}
