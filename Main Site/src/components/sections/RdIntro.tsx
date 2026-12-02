import { Section, SectionHeader } from '@/components/layout/Section'
import { Parallax } from '@/components/motion/Parallax'
import { Reveal } from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { Button } from '@/components/ui/Button'
import { IconChip } from '@/components/ui/IconChip'
import { Media } from '@/components/ui/Media'
import { rdIntro } from '@/data/home'

export function RdIntro() {
  return (
    <Section variant="surface">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeader eyebrow={rdIntro.eyebrow} title={rdIntro.title} body={rdIntro.body} />
          <Stagger as="ul" className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {rdIntro.items.map((item) => (
              <StaggerItem as="li" key={item.title} className="flex gap-4">
                <IconChip icon={item.icon} />
                <div>
                  <h3 className="font-sans text-base font-semibold">{item.title}</h3>
                  <p className="mt-1 text-[0.9375rem] text-ink-soft">{item.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-12">
            <Button to={rdIntro.cta.to} arrow>
              {rdIntro.cta.label}
            </Button>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-5">
          <Parallax offset={24} className="overflow-hidden rounded-[28px]">
            <Media image={rdIntro.image} className="aspect-[4/5] w-full" />
          </Parallax>
        </Reveal>
      </div>
    </Section>
  )
}
