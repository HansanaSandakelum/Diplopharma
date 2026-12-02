import { HeartHandshake } from 'lucide-react'
import { PageHero } from '@/components/layout/PageHero'
import { Section, SectionHeader } from '@/components/layout/Section'
import { Seo } from '@/components/layout/Seo'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { CtaPanel } from '@/components/sections/CtaPanel'
import { StoriesCarousel } from '@/components/sections/StoriesCarousel'
import { Button } from '@/components/ui/Button'
import { stories } from '@/data/stories'

export default function PatientsPage() {
  return (
    <>
      <Seo
        title="Patient Stories"
        description="Real stories from people living with the conditions we study, and the families and clinicians beside them."
        path="/patients"
      />
      <PageHero
        eyebrow="Patient Stories"
        title={'Behind every breakthrough\nis a person.'}
        body="These are the people who inspire our work. They share their experiences in their own words, with their full consent."
        art="bubbles"
      />

      <StoriesCarousel eyebrow="Films" title="Watch their stories." variant="surface" />

      <Section variant="tint">
        <SectionHeader eyebrow="In Their Words" title="What matters most to patients." />
        <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((story) => (
            <StaggerItem key={story.slug}>
              <figure className="flex h-full flex-col rounded-[var(--radius-card)] bg-white p-8 shadow-card">
                <blockquote className="flex-1 font-display text-lg leading-snug font-medium text-ink">
                  “{story.quote}”
                </blockquote>
                <figcaption className="mt-8 text-sm">
                  <span className="block font-medium text-ink">{story.name}</span>
                  <span className="text-ink-soft">{story.caption}</span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section variant="canvas">
        <div className="grid items-center gap-8 rounded-[var(--radius-card)] border border-line bg-white p-8 md:grid-cols-[auto_1fr_auto] md:p-12">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">
            <HeartHandshake aria-hidden="true" strokeWidth={1.5} className="size-7" />
          </span>
          <div>
            <h2 className="text-h3">Would you like to share your story?</h2>
            <p className="mt-2 text-ink-soft">
              We are always keen to hear from patients, carers and advocacy groups. Stories are
              never used to promote a medicine.
            </p>
          </div>
          <Button to="/contact" arrow>
            Get in touch
          </Button>
        </div>
      </Section>

      <CtaPanel />
    </>
  )
}
