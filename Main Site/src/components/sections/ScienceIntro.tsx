import { Check } from 'lucide-react'
import { GlassArt } from '@/components/art/GlassArt'
import { Section, SectionHeader } from '@/components/layout/Section'
import { Float } from '@/components/motion/Float'
import { Reveal } from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { Button } from '@/components/ui/Button'
import { scienceIntro } from '@/data/science'

export function ScienceIntro() {
  return (
    <Section variant="canvas" id="science-intro" className="pt-16 md:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <SectionHeader
            as="h1"
            eyebrow={scienceIntro.eyebrow}
            title={scienceIntro.title}
            body={scienceIntro.body}
          />
          <Reveal className="mt-9">
            <Button to={scienceIntro.cta.to} arrow>
              {scienceIntro.cta.label}
            </Button>
          </Reveal>
          <Stagger as="ul" className="mt-12 grid max-w-2xl gap-3 sm:grid-cols-2">
            {scienceIntro.pills.map((pill) => (
              <StaggerItem
                as="li"
                key={pill}
                className="flex min-h-14 items-center gap-3 rounded-full border border-line bg-white px-5 font-medium text-ink"
              >
                <span className="inline-flex size-6 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                  <Check aria-hidden="true" strokeWidth={2} className="size-3.5" />
                </span>
                {pill}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <div className="hidden lg:col-span-4 lg:block">
          <Float duration={8}>
            <GlassArt name="molecule" className="mx-auto max-w-sm" />
          </Float>
        </div>
      </div>
    </Section>
  )
}
