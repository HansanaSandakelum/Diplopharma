import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { PageHero } from '@/components/layout/PageHero'
import { Section, SectionHeader } from '@/components/layout/Section'
import { Seo } from '@/components/layout/Seo'
import { Reveal } from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { CtaPanel } from '@/components/sections/CtaPanel'
import { CosmeticProductTable } from '@/components/sections/CosmeticProductTable'
import { InsightsGrid } from '@/components/sections/InsightsGrid'
import { Button } from '@/components/ui/Button'
import { KeepEnglish } from '@/components/ui/KeepEnglish'
import { cosmeticCards, getCosmeticPage } from '@/data/cosmetics'
import { insights } from '@/data/insights'
import { NotFoundContent } from '@/pages/NotFound/NotFoundPage'

export default function CosmeticDetailPage() {
  const { slug = '' } = useParams()
  const group = getCosmeticPage(slug)
  if (!group) return <NotFoundContent />

  // For now, the same two articles as the Dermatology page.
  const related = insights.filter((i) => i.areas?.includes('dermatology')).slice(0, 2)
  const others = cosmeticCards.filter((a) => a.slug !== group.slug)

  return (
    <>
      <Seo
        title={group.title}
        description={`${group.short} ${group.body}`}
        path={`/therapeutic-areas/cosmetic/${group.slug}`}
      />
      <PageHero
        eyebrow={`Cosmetic & Personal Care · ${group.title}`}
        title={group.heading}
        body={<KeepEnglish text={group.body} />}
        art={group.art}
        actions={
          <Button to="/therapeutic-areas/cosmetic" variant="secondary">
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
              title={`Our approach to\n${group.title.toLowerCase()}`}
            />
          </div>
          <Reveal className="space-y-5 text-lg text-ink-soft lg:col-span-7 lg:pt-12">
            {group.overview.map((p) => (
              <p key={p}>
                <KeepEnglish text={p} />
              </p>
            ))}
          </Reveal>
        </div>
        <Stagger as="ul" className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {group.subTopics.map((topic, i) => (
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
                <KeepEnglish text={topic.detail} />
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

      {group.products.length > 0 && (
        <Section variant="canvas">
          <SectionHeader eyebrow="Products" title={`${group.title} products`} />
          <Reveal className="mt-10">
            <CosmeticProductTable
              products={group.products}
              groupTitle={group.title}
              groupTo={`/therapeutic-areas/cosmetic/${group.slug}`}
            />
          </Reveal>
        </Section>
      )}

      {related.length > 0 && (
        <InsightsGrid
          items={related}
          eyebrow="Insights"
          title={`Latest in ${group.title.toLowerCase()}`}
        />
      )}

      <Section variant="tint" className="py-16 md:py-20">
        <h2 className="font-sans text-base font-semibold">Explore other areas</h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {others.map((a) => (
            <li key={a.slug}>
              <Link
                to={a.to}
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
