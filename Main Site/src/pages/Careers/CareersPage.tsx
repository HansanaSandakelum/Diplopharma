import { ArrowRight, MapPin } from 'lucide-react'
import { useId, useMemo, useState } from 'react'
import { Link } from 'react-router'
import { PageHero } from '@/components/layout/PageHero'
import { Section, SectionHeader } from '@/components/layout/Section'
import { Seo } from '@/components/layout/Seo'
import { Reveal } from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Field'
import { IconChip } from '@/components/ui/IconChip'
import { Media } from '@/components/ui/Media'
import { benefits, careersHero, employeeQuotes } from '@/data/careers'
import { jobs } from '@/data/jobs'

const unique = (values: string[]) => [...new Set(values)].sort()

function OpenRoles() {
  const id = useId()
  const [department, setDepartment] = useState('all')
  const [location, setLocation] = useState('all')
  const departments = useMemo(() => unique(jobs.map((j) => j.department)), [])
  const locations = useMemo(() => unique(jobs.map((j) => j.location)), [])

  const visible = jobs.filter(
    (job) =>
      (department === 'all' || job.department === department) &&
      (location === 'all' || job.location === location),
  )

  return (
    <Section variant="surface" id="roles">
      <SectionHeader eyebrow="Open Roles" title="Find your next role." />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:max-w-2xl">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-dept`} className="text-sm font-medium text-ink">
            Department
          </label>
          <Select
            id={`${id}-dept`}
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option value="all">All departments</option>
            {departments.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </Select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-loc`} className="text-sm font-medium text-ink">
            Location
          </label>
          <Select id={`${id}-loc`} value={location} onChange={(e) => setLocation(e.target.value)}>
            <option value="all">All locations</option>
            {locations.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </Select>
        </div>
      </div>
      <p className="mt-8 text-sm text-muted" role="status" aria-live="polite">
        {visible.length} {visible.length === 1 ? 'role' : 'roles'} available
      </p>
      <ul className="mt-4 border-t border-line">
        {visible.map((job) => (
          <li key={job.slug} className="group relative border-b border-line">
            <div className="grid gap-3 py-6 transition-colors md:grid-cols-[1fr_auto_auto] md:items-center md:gap-8">
              <div>
                <h3 className="font-sans text-lg font-semibold">
                  <Link
                    to={`/careers/${job.slug}`}
                    className="after:absolute after:inset-0 after:content-[''] group-hover:text-brand-700"
                  >
                    {job.title}
                  </Link>
                </h3>
                <p className="mt-1 text-sm text-ink-soft">{job.department}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-ink-soft">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin aria-hidden="true" strokeWidth={1.5} className="size-4 text-brand-600" />
                  {job.location}
                </span>
                <Badge tone="neutral">{job.type}</Badge>
              </div>
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.5}
                className="hidden size-5 text-ink transition-transform duration-300 group-hover:translate-x-1 md:block"
              />
            </div>
          </li>
        ))}
      </ul>
      {visible.length === 0 && (
        <p className="py-12 text-center text-ink-soft">
          No roles match these filters right now. Please check back soon.
        </p>
      )}
    </Section>
  )
}

export default function CareersPage() {
  return (
    <>
      <Seo title="Careers" description={careersHero.body} path="/careers" />
      <PageHero
        eyebrow={careersHero.eyebrow}
        title={careersHero.title}
        body={careersHero.body}
        actions={
          <Button to="#roles" arrow>
            View open roles
          </Button>
        }
        aside={
          <Media
            image={careersHero.image}
            priority
            className="aspect-[4/5] w-full rounded-[28px] shadow-card"
          />
        }
      />

      <Section variant="tint">
        <SectionHeader eyebrow="Benefits" title={'Support for the whole\nof your life.'} />
        <Stagger as="ul" className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <StaggerItem
              as="li"
              key={benefit.title}
              className="rounded-[var(--radius-card)] bg-white p-7 shadow-card"
            >
              <IconChip icon={benefit.icon} />
              <h3 className="mt-6 text-h3">{benefit.title}</h3>
              <p className="mt-2 text-ink-soft">{benefit.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section variant="canvas">
        <SectionHeader eyebrow="Our People" title="In their own words." />
        <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {employeeQuotes.map((q) => (
            <StaggerItem key={q.role}>
              <figure className="flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-8">
                <blockquote className="flex-1 font-display text-lg leading-snug font-medium text-ink">
                  “{q.quote}”
                </blockquote>
                <figcaption className="mt-8 text-sm">
                  <span className="block font-medium text-ink">{q.name}</span>
                  <span className="text-ink-soft">{q.role}</span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Reveal>
        <OpenRoles />
      </Reveal>
    </>
  )
}
