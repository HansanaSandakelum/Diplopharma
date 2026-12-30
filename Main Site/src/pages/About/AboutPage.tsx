import { BadgeCheck, Mail, MapPin, Phone } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Section, SectionHeader } from '@/components/layout/Section'
import { Seo } from '@/components/layout/Seo'
import { Marquee } from '@/components/motion/Marquee'
import { Reveal } from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { AboutHero } from '@/components/sections/AboutHero'
import { CtaPanel } from '@/components/sections/CtaPanel'
import { Timeline } from '@/components/sections/Timeline'
import { Badge } from '@/components/ui/Badge'
import { Dialog } from '@/components/ui/Dialog'
import { IconChip } from '@/components/ui/IconChip'
import { KeepEnglish } from '@/components/ui/KeepEnglish'
import { Media } from '@/components/ui/Media'
import { aboutHero, aboutValues, certifications, diploValues, missionVision } from '@/data/about'
import { leadership } from '@/data/leadership'
import { cn } from '@/lib/cn'
import { offices } from '@/data/site'
import type { Leader } from '@/types/content'

const leaderGroups = [
  { id: 'board', label: 'Board of Directors' },
  { id: 'advisors', label: 'Board Advisor & Consultants' },
  { id: 'management', label: 'Key Management Team' },
] as const

/** Certifications ticker, used under the hero and in the Quality section */
function CertificationMarquee() {
  return (
    <Marquee duration={50} repeat={2}>
      {certifications.map((cert) => (
        <div
          key={cert.name}
          className="flex min-w-60 items-center gap-4 rounded-2xl border border-line bg-white px-6 py-5"
        >
          <BadgeCheck aria-hidden="true" strokeWidth={1.25} className="size-9 text-brand-600" />
          <div>
            <p className="font-display font-medium text-ink">{cert.name}</p>
            <p className="text-sm text-muted">{cert.body}</p>
          </div>
        </div>
      ))}
    </Marquee>
  )
}

export default function AboutPage() {
  const [leader, setLeader] = useState<Leader | null>(null)

  return (
    <>
      <Seo title="About Us" description={aboutHero.body} path="/about" />
      <AboutHero />

      {/* Certifications ticker under the hero */}
      <Section variant="canvas" className="py-10 md:py-12">
        <Reveal>
          <CertificationMarquee />
        </Reveal>
      </Section>

      <Timeline />

      {/* Mission & vision */}
      <Section variant="tint">
        <Stagger className="grid gap-6 md:grid-cols-2">
          {missionVision.map((item) => (
            <StaggerItem
              key={item.label}
              className="rounded-[var(--radius-card)] bg-white p-8 shadow-card md:p-12"
            >
              {/* Pill label, same style as the About hero eyebrow */}
              <h2 className="inline-flex items-center gap-2 rounded-full border border-brand-700/20 bg-white/60 px-4 py-1.5 font-sans text-eyebrow font-medium tracking-wide text-brand-700 uppercase">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-500" />
                {item.label}
              </h2>
              <p className="mt-6 font-display text-[clamp(1.375rem,2.4vw,2rem)] leading-snug font-medium tracking-[-0.02em] text-ink">
                {item.text}
              </p>
              {item.body && <p className="mt-4 text-base text-ink-soft">{item.body}</p>}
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

      {/* D·I·P·L·O values, one row per letter of the name, in their own section */}
      <Section variant="tint" className="py-14 md:py-20">
        <h2 className="text-eyebrow font-medium tracking-wide text-brand-700 uppercase">
          D·I·P·L·O
        </h2>
        <Stagger as="ul" className="mt-5 flex flex-col gap-1.5">
          {diploValues.map((value, i) => (
            <StaggerItem as="li" key={value.title}>
              {/* Press effect: the row dips on click/tap and the letter bounces */}
              <motion.div
                className="flex cursor-pointer overflow-hidden rounded-xl border border-line bg-white transition-shadow select-none hover:shadow-card"
                whileTap="pressed"
                variants={{ pressed: { scale: 0.98 } }}
                transition={{ type: 'spring', stiffness: 500, damping: 25 }}
              >
                {/* Letter block: dark and mid blue alternate, like the D·I·P·L·O sheet */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex w-16 shrink-0 items-center justify-center text-white md:w-24',
                    i % 2 === 0 ? 'bg-brand-900' : 'bg-brand-700',
                  )}
                >
                  <motion.span
                    className="font-display text-3xl font-bold md:text-4xl"
                    variants={{ pressed: { scale: 1.25 } }}
                    transition={{ type: 'spring', stiffness: 600, damping: 12 }}
                  >
                    {value.letter}
                  </motion.span>
                </span>
                <div className="px-5 py-5 md:px-8 md:py-6">
                  <h3 className="text-lg font-bold text-brand-700 md:text-xl">{value.title}</h3>
                  <p className="mt-1.5 text-ink-soft">{value.body}</p>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Leadership */}
      <Section variant="surface" id="leadership">
        <SectionHeader eyebrow="Leadership" title="The team guiding Diplo Pharma International." />
        {/* One grid per group, in the order of the profiles document */}
        {leaderGroups.map((group) => (
          <div key={group.id} className="mt-14">
            <h3 className="text-eyebrow font-medium tracking-wide text-brand-700 uppercase">
              {group.label}
            </h3>
            <Stagger
              as="ul"
              className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4"
            >
              {leadership
                .filter((person) => person.group === group.id)
                .map((person) => (
                  <StaggerItem as="li" key={person.name}>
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
                        {person.quote ? 'Read full message' : 'View profile'}
                      </span>
                    </button>
                  </StaggerItem>
                ))}
            </Stagger>
          </div>
        ))}
        <Dialog
          open={leader !== null}
          onOpenChange={(open) => !open && setLeader(null)}
          title={leader?.name ?? 'Leader'}
          description={leader?.role}
          size={leader?.quote || leader?.tagline ? 'xl' : 'lg'}
        >
          {leader && (
            <div className="space-y-6">
              {/* Opening statement, or the experience line for a profile */}
              {(leader.quote || leader.tagline) && (
                <blockquote className="border-l-4 border-brand-500 pl-5 text-lg leading-relaxed text-brand-700 italic">
                  <KeepEnglish text={leader.quote ?? leader.tagline ?? ''} />
                </blockquote>
              )}
              <div className="grid gap-6 sm:grid-cols-[180px_1fr]">
                <Media
                  image={leader.image}
                  showHint={false}
                  className="aspect-[4/5] w-32 rounded-xl sm:sticky sm:top-0 sm:w-full sm:self-start"
                />
                <div className="space-y-4 text-ink-soft">
                  {leader.bio.map((p) => (
                    <p key={p}>
                      <KeepEnglish text={p} />
                    </p>
                  ))}
                  {/* Sign-off (full message only) */}
                  {leader.company && (
                    <p className="pt-2">
                      <span className="block font-bold text-brand-900">{leader.name}</span>
                      <span className="block text-sm font-medium text-brand-600">
                        {leader.role}
                      </span>
                      <span className="block text-sm">
                        <KeepEnglish text={leader.company} />
                      </span>
                    </p>
                  )}
                  {/* Profile extras: positions, expertise, education */}
                  {leader.positions && (
                    <div className="pt-2">
                      <h3 className="font-bold text-brand-900">Leadership roles</h3>
                      <ul className="mt-2 space-y-1">
                        {leader.positions.map((pos) => (
                          <li key={pos.company}>
                            <span className="font-medium text-ink">
                              <KeepEnglish text={pos.company} />
                            </span>
                            <span className="text-sm"> — {pos.detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {leader.expertise && (
                    <div className="pt-2">
                      <h3 className="font-bold text-brand-900">Expertise</h3>
                      <p className="mt-2">{leader.expertise.join(' · ')}</p>
                    </div>
                  )}
                  {leader.education && (
                    <div className="pt-2">
                      <h3 className="font-bold text-brand-900">Education</h3>
                      <p className="mt-2">{leader.education}</p>
                    </div>
                  )}
                </div>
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
          <CertificationMarquee />
        </Reveal>
      </Section>

      {/* Locations */}
      <Section variant="canvas" id="locations">
        <SectionHeader eyebrow="Locations" title="Where we research, make and serve." />
        <Stagger as="ul" className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {offices.map((office) => (
            <StaggerItem
              as="li"
              key={office.name}
              className="flex flex-col rounded-[var(--radius-card)] border border-line bg-white p-6"
            >
              <Badge className="self-start">{office.kind}</Badge>
              <h3 className="mt-5 font-sans text-lg font-semibold">
                <KeepEnglish text={office.name} />
              </h3>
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
              {office.landline && (
                <a
                  href={`tel:${office.landline.replace(/\s/g, '')}`}
                  className="mt-3 flex min-h-11 items-center gap-2 text-sm text-ink-soft hover:text-ink"
                >
                  <Phone
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-4 shrink-0 text-brand-600"
                  />
                  {office.landline}
                </a>
              )}
              {office.phone && (
                <a
                  href={`tel:${office.phone.replace(/\s/g, '')}`}
                  className={cn(
                    'flex min-h-11 items-center gap-2 text-sm text-ink-soft hover:text-ink',
                    !office.landline && 'mt-3',
                  )}
                >
                  <Phone
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-4 shrink-0 text-brand-600"
                  />
                  {office.phone}
                </a>
              )}
              {office.email && (
                <a
                  href={`mailto:${office.email}`}
                  className="flex min-h-11 items-center gap-2 text-sm text-ink-soft hover:text-ink"
                >
                  <Mail
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-4 shrink-0 text-brand-600"
                  />
                  <span className="min-w-0 wrap-anywhere">{office.email}</span>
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
