import { ArrowLeft, ArrowUpRight, Briefcase, Calendar, MapPin } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { Container } from '@/components/layout/Container'
import { Seo } from '@/components/layout/Seo'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { KeepEnglish } from '@/components/ui/KeepEnglish'
import { getJob } from '@/data/jobs'
import { formatDate } from '@/lib/formatters'
import { jobPostingJsonLd } from '@/lib/seo'
import { NotFoundContent } from '@/pages/NotFound/NotFoundPage'

export default function JobDetailPage() {
  const { slug = '' } = useParams()
  const job = getJob(slug)
  if (!job) return <NotFoundContent />

  const apply = (
    <Button href={job.applyUrl} target="_blank" rel="noopener noreferrer">
      <span className="inline-flex items-center gap-2">
        Apply now
        <ArrowUpRight aria-hidden="true" strokeWidth={1.75} className="size-4" />
        <span className="sr-only">(opens our recruitment portal in a new tab)</span>
      </span>
    </Button>
  )

  return (
    <>
      <Seo
        title={job.title}
        description={job.summary}
        path={`/careers/${job.slug}`}
        jsonLd={jobPostingJsonLd(job)}
      />
      <section className="bg-canvas bg-[radial-gradient(circle_at_80%_10%,var(--color-brand-100),transparent_55%)] pt-36 pb-16 md:pt-44">
        <Container>
          <Link
            to="/careers#roles"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink-soft hover:text-ink"
          >
            <ArrowLeft aria-hidden="true" strokeWidth={1.5} className="size-4" />
            All open roles
          </Link>
          <Eyebrow className="mt-8 mb-5">{job.department}</Eyebrow>
          <SplitHeading as="h1" text={job.title} immediate className="max-w-4xl" />
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-ink-soft">
            <li className="inline-flex items-center gap-2">
              <MapPin aria-hidden="true" strokeWidth={1.5} className="size-4 text-brand-600" />
              {job.location}
            </li>
            <li className="inline-flex items-center gap-2">
              <Briefcase aria-hidden="true" strokeWidth={1.5} className="size-4 text-brand-600" />
              {job.type}
            </li>
            <li className="inline-flex items-center gap-2">
              <Calendar aria-hidden="true" strokeWidth={1.5} className="size-4 text-brand-600" />
              Posted <time dateTime={job.posted}>{formatDate(job.posted)}</time>
            </li>
          </ul>
          <div className="mt-9">{apply}</div>
        </Container>
      </section>

      <section className="bg-surface py-20 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="prose-dp text-lg text-ink-soft lg:col-span-8">
            <p className="text-xl text-ink">{job.summary}</p>
            <h2>What you’ll do</h2>
            <ul>
              {job.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2>What you’ll bring</h2>
            <ul>
              {job.requirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2>Our commitment</h2>
            <p>
              <KeepEnglish text="Diplo Pharma International is an equal-opportunity employer. We welcome applications from everyone and make reasonable adjustments throughout our hiring process." />{' '}
              {/* TODO: confirm wording with HR/legal */}
            </p>
          </div>
          <aside className="lg:col-span-4">
            <div className="rounded-[var(--radius-card)] border border-line bg-canvas p-7 lg:sticky lg:top-28">
              <h2 className="font-sans text-lg font-semibold">Interested?</h2>
              <p className="mt-2 text-ink-soft">
                Applications are handled through our recruitment portal.
              </p>
              <div className="mt-6">{apply}</div>
            </div>
          </aside>
        </Container>
      </section>
    </>
  )
}
