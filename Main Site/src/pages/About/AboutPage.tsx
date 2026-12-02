import { BadgeCheck, Mail, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import { PageHero } from '@/components/layout/PageHero'
import { Section, SectionHeader } from '@/components/layout/Section'
import { Seo } from '@/components/layout/Seo'
import { Marquee } from '@/components/motion/Marquee'
import { Reveal } from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { CtaPanel } from '@/components/sections/CtaPanel'
import { Timeline } from '@/components/sections/Timeline'
import { Badge } from '@/components/ui/Badge'
import { Dialog } from '@/components/ui/Dialog'
import { IconChip } from '@/components/ui/IconChip'
import { Media } from '@/components/ui/Media'
import { aboutHero, aboutValues, certifications, missionVision } from '@/data/about'
import { leadership } from '@/data/leadership'
import { offices } from '@/data/site'
import type { Leader } from '@/types/content'

export default function AboutPage() {
  const [leader, setLeader] = useState<Leader | null>(null)

  return (
    <>
      <Seo title="About Us" description={aboutHero.body} path="/about" />
      <PageHero
        eyebrow={aboutHero.eyebrow}
        title={aboutHero.title}
        body={aboutHero.body}
        art="sphere"
      />

      <Timeline />

      {/* Mission & vision */}
      <Section variant="tint">
        <Stagger className="grid gap-6 md:grid-cols-2">
          {missionVision.map((item) => (
            <StaggerItem
              key={item.label}
              className="rounded-[var(--radius-card)] bg-white p-8 shadow-card md:p-12"
            >
              <h2 className="font-sans text-eyebrow font-medium tracking-wide text-muted">
                {item.label}
              </h2>
              <p className="mt-6 font-display text-[clamp(1.375rem,2.4vw,2rem)] leading-snug font-medium tracking-[-0.02em] text-ink">
                {item.text}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Values */}
      <Section variant="canvas">
        <SectionHeader eyebrow="Our Values" title={'What we stand for,\nevery day.'} />
        <Stagger as="ul" className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {aboutValues.map((value) => (
            <StaggerItem
              as="li"
              key={value.title}
              className="rounded-[var(--radius-card)] border border-line bg-white p-7"
            >
              <IconChip icon={value.icon} />
              <h3 className="mt-8 text-h3">{value.title}</h3>
              <p className="mt-2 text-ink-soft">{value.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Leadership */}
      <Section variant="surface" id="leadership">
        <SectionHeader eyebrow="Leadership" title="The team guiding Diplopharma." />
        <Stagger as="ul" className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {leadership.map((person) => (
            <StaggerItem as="li" key={person.role}>
              <button
                type="button"
                onClick={() => setLeader(person)}
                className="group block w-full text-left"
              >
                <span className="block overflow-hidden rounded-[var(--radius-card)]">
                  <Media
                    image={person.image}
                    showHint={false}
                    className="aspect-[4/5] w-full transition-transform duration-700 ease-out-quint group-hover:scale-[1.04]"
                  />
                </span>
                <span className="mt-5 block font-display text-lg font-medium text-ink">
                  {person.name}
                </span>
                <span className="mt-1 block text-ink-soft">{person.role}</span>
                <span className="mt-3 inline-block text-sm font-medium text-brand-700 group-hover:underline">
                  Read bio
                </span>
              </button>
            </StaggerItem>
          ))}
        </Stagger>
        <Dialog
          open={leader !== null}
          onOpenChange={(open) => !open && setLeader(null)}
          title={leader?.name ?? 'Leader'}
          description={leader?.role}
          size="lg"
        >
          {leader && (
            <div className="grid gap-6 sm:grid-cols-[180px_1fr]">
              <Media
                image={leader.image}
                showHint={false}
                className="aspect-[4/5] w-full rounded-xl"
              />
              <div className="space-y-4 text-ink-soft">
                {leader.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          )}
        </Dialog>
      </Section>

      {/* Quality & certifications */}
      <Section variant="tint">
        <SectionHeader
          eyebrow="Quality"
          title="Certified to the highest standards."
          body="Our sites operate under internationally recognized quality, environmental and safety systems, and are inspected regularly by regulators."
        />
        <Reveal className="mt-12">
          {/* TODO: replace with official certification logos */}
          <Marquee duration={35}>
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="flex min-w-60 items-center gap-4 rounded-2xl border border-line bg-white px-6 py-5"
              >
                <BadgeCheck
                  aria-hidden="true"
                  strokeWidth={1.25}
                  className="size-9 text-brand-600"
                />
                <div>
                  <p className="font-display font-medium text-ink">{cert.name}</p>
                  <p className="text-sm text-muted">{cert.body}</p>
                </div>
              </div>
            ))}
          </Marquee>
        </Reveal>
      </Section>

      {/* Locations */}
      <Section variant="canvas" id="locations">
        <SectionHeader eyebrow="Locations" title="Where we research, make and serve." />
        <Stagger as="ul" className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {offices.map((office) => (
            <StaggerItem
              as="li"
              key={office.name}
              className="flex flex-col rounded-[var(--radius-card)] border border-line bg-white p-6"
            >
              <Badge className="self-start">{office.kind}</Badge>
              <h3 className="mt-5 font-sans text-lg font-semibold">{office.name}</h3>
              <address className="mt-3 flex gap-2 text-sm text-ink-soft not-italic">
                <MapPin
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="mt-0.5 size-4 shrink-0 text-brand-600"
                />
                <span>
                  {office.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </address>
              {office.phone && (
                <a
                  href={`tel:${office.phone.replace(/\s/g, '')}`}
                  className="mt-3 flex min-h-11 items-center gap-2 text-sm text-ink-soft hover:text-ink"
                >
                  <Phone aria-hidden="true" strokeWidth={1.5} className="size-4 text-brand-600" />
                  {office.phone}
                </a>
              )}
              {office.email && (
                <a
                  href={`mailto:${office.email}`}
                  className="flex min-h-11 items-center gap-2 text-sm text-ink-soft hover:text-ink"
                >
                  <Mail aria-hidden="true" strokeWidth={1.5} className="size-4 text-brand-600" />
                  {office.email}
                </a>
              )}
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CtaPanel
        title="Want to build what comes next with us?"
        body="Explore open roles, or start a partnership conversation."
        primary={{ label: 'View careers', to: '/careers' }}
        secondary={{ label: 'Partner With Us', to: '/partner' }}
      />
    </>
  )
}
