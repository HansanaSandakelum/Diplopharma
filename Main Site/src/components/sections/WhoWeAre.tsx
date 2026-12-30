import { Section } from '@/components/layout/Section'
import { Reveal } from '@/components/motion/Reveal'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { IconChip } from '@/components/ui/IconChip'
import { KeepEnglish } from '@/components/ui/KeepEnglish'
import { Media } from '@/components/ui/Media'
import { whoWeAre } from '@/data/home'

export function WhoWeAre() {
  return (
    <Section variant="surface">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <Media
            image={whoWeAre.image}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-4/5 rounded-[28px] border border-line"
          />
        </Reveal>
        <div className="lg:col-span-7">
          <Reveal y={12}>
            <Eyebrow className="mb-5">{whoWeAre.eyebrow}</Eyebrow>
          </Reveal>
          <SplitHeading text={whoWeAre.title} />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-lg text-ink-soft">
              <KeepEnglish text={whoWeAre.body} />
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-6">
            <Button to={whoWeAre.cta.to} arrow>
              {whoWeAre.cta.label}
            </Button>
            <span className="flex items-center gap-3 text-sm font-medium text-ink">
              <IconChip icon="globe" />
              {whoWeAre.caption}
            </span>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
