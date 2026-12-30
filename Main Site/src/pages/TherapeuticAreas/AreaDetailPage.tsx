import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { PageHero } from '@/components/layout/PageHero'
import { Section, SectionHeader } from '@/components/layout/Section'
import { Seo } from '@/components/layout/Seo'
import { Reveal } from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { CtaPanel } from '@/components/sections/CtaPanel'
import { InsightsGrid } from '@/components/sections/InsightsGrid'
import { PipelineTable } from '@/components/sections/PipelineTable'
import { Button } from '@/components/ui/Button'
import { KeepEnglish } from '@/components/ui/KeepEnglish'
import { insights } from '@/data/insights'
import { pipeline } from '@/data/pipeline'
import { disclaimers } from '@/data/site'
import { getArea, therapeuticAreas } from '@/data/therapeuticAreas'
import { NotFoundContent } from '@/pages/NotFound/NotFoundPage'

export default function AreaDetailPage() {
  const { slug = '' } = useParams()
  const area = getArea(slug)
  if (!area) return <NotFoundContent />

  const programs = pipeline.filter((p) => p.area === area.slug || p.alsoIn?.includes(area.slug))
  const related = insights.filter((i) => i.areas?.includes(area.slug)).slice(0, 2)
  const others = therapeuticAreas.filter((a) => a.slug !== area.slug)

  return (
    <>
      <Seo
        title={area.title}
        description={`${area.short} ${area.body}`}
        path={`/therapeutic-areas/${area.slug}`}
      />
      <PageHero
        eyebrow={`Therapeutic Areas · ${area.title}`}
        title={area.heading}
        body={<KeepEnglish text={area.body} />}
        art={area.art}
        actions={
          <Button to="/therapeutic-areas" variant="secondary">
            <span className="inline-flex items-center gap-2">
              <ArrowLeft aria-hidden="true" strokeWidth={1.5} className="size-4" />
              All areas
            </span>
          </Button>
        }
      />

      <Section variant="surface">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Overview"
              title={`Our approach to\n${area.title.toLowerCase()}`}
            />
          </div>
          <Reveal className="space-y-5 text-lg text-ink-soft lg:col-span-7 lg:pt-12">
            {area.overview.map((p) => (
              <p key={p}>
                <KeepEnglish text={p} />
              </p>
            ))}
          </Reveal>
        </div>
        <Stagger as="ul" className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {area.subTopics.map((topic, i) => (
            <StaggerItem
              as="li"
              key={topic.title}
              className="flex flex-col rounded-[var(--radius-card)] border border-line bg-canvas p-6"
            >
              <div>
                <span className="font-display text-sm text-brand-700">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-6 font-sans text-lg font-semibold">
                <KeepEnglish text={topic.title} />
              </h3>
              <p className="mt-2 text-[0.9375rem] text-ink-soft">
                <KeepEnglish text={topic.detail ?? topic.body} />
              </p>
              {topic.tags && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {topic.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-line bg-white px-3 py-1 text-xs text-ink-soft"
                    >
                      <KeepEnglish text={tag} />
                    </li>
                  ))}
                </ul>
              )}
              {topic.note && (
                // The outer padding keeps a gap above the line in the tallest card, where mt-auto is zero.
                <div className="mt-auto pt-5">
                  <p className="border-t border-line pt-4 text-sm text-muted">
                    <KeepEnglish text={topic.note} />
                  </p>
                </div>
              )}
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {programs.length > 0 && (
        <Section variant="canvas">
          <SectionHeader
            eyebrow="Pipeline"
            title={`${area.title} programs`}
            aside={
              <Button to="/pipeline" variant="secondary" arrow>
                Full pipeline
              </Button>
            }
          />
          <Reveal className="mt-10" amount={0.01}>
            <PipelineTable programs={programs} filters={false} grouped />
          </Reveal>
          <p className="mt-6 max-w-3xl text-sm text-muted">
            {disclaimers.pipeline(disclaimers.pipelineDate)}
          </p>
        </Section>
      )}

      {related.length > 0 && (
        <InsightsGrid
          items={related}
          eyebrow="Insights"
          title={`Latest in ${area.title.toLowerCase()}`}
        />
      )}

      <Section variant="tint" className="py-16 md:py-20">
        <h2 className="font-sans text-base font-semibold">Explore other areas</h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {others.map((a) => (
            <li key={a.slug}>
              <Link
                to={`/therapeutic-areas/${a.slug}`}
                className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-5 text-sm font-medium text-ink transition-colors hover:border-brand-300 hover:bg-brand-50"
              >
                {a.title}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaPanel />
    </>
  )
}
