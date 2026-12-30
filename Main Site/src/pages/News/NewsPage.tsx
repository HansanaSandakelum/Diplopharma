import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'
import { PageHero } from '@/components/layout/PageHero'
import { Section } from '@/components/layout/Section'
import { Seo } from '@/components/layout/Seo'
import { Reveal } from '@/components/motion/Reveal'
import { ArticleCard } from '@/components/sections/ArticleCard'
import { insightCategories, insights } from '@/data/insights'
import { cn } from '@/lib/cn'
import type { InsightCategory } from '@/types/content'

const PAGE_SIZE = 6

export default function NewsPage() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') as InsightCategory | null
  const page = Math.max(1, Number(params.get('page')) || 1)

  const sorted = [...insights].sort((a, b) => b.date.localeCompare(a.date))
  const featured = !category && page === 1 ? sorted[0] : undefined
  const pool = sorted.filter((i) => (!category || i.category === category) && i !== featured)
  const pages = Math.max(1, Math.ceil(pool.length / PAGE_SIZE))
  const current = Math.min(page, pages)
  const items = pool.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)

  const setCategory = (value: InsightCategory | null) => {
    const next = new URLSearchParams()
    if (value) next.set('category', value)
    setParams(next, { preventScrollReset: true })
  }

  const pageHref = (n: number) => {
    const next = new URLSearchParams(params)
    if (n > 1) next.set('page', String(n))
    else next.delete('page')
    const qs = next.toString()
    return `/news${qs ? `?${qs}` : ''}`
  }

  const chip = (active: boolean) =>
    cn(
      'inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-medium transition-colors',
      active
        ? 'border-ink bg-ink text-white'
        : 'border-line bg-white text-ink hover:border-brand-300 hover:bg-brand-50',
    )

  return (
    <>
      <Seo
        title="News & Insights"
        description="News, research insights and stories from Diplo Pharma International."
        path="/news"
      />
      <PageHero
        eyebrow="News & Insights"
        title={'Ideas shaping the future\nof healthcare.'}
        body="Company news, perspectives from our scientists and stories from the people we serve."
      />

      <Section variant="surface" className="pt-12 md:pt-16">
        {featured && (
          <Reveal className="mb-20">
            <h2 className="sr-only">Featured</h2>
            <ArticleCard article={featured} size="lg" headingLevel="h3" className="lg:max-w-4xl" />
          </Reveal>
        )}

        <h2 className="text-h3">{category ? category : 'All stories'}</h2>
        <div role="group" aria-label="Filter by category" className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            className={chip(!category)}
            aria-pressed={!category}
            onClick={() => setCategory(null)}
          >
            All
          </button>
          {insightCategories.map((c) => (
            <button
              key={c}
              type="button"
              className={chip(category === c)}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {items.length > 0 ? (
          <ul className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {items.map((article) => (
              <li key={article.slug}>
                <ArticleCard article={article} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-12 text-ink-soft">No articles in this category yet.</p>
        )}

        {pages > 1 && (
          <nav
            aria-label="Pagination"
            className="mt-16 flex items-center justify-between border-t border-line pt-8"
          >
            {current > 1 ? (
              <Link
                to={pageHref(current - 1)}
                className="inline-flex min-h-11 items-center gap-2 font-medium text-ink"
              >
                <ArrowLeft aria-hidden="true" strokeWidth={1.5} className="size-4" /> Previous
              </Link>
            ) : (
              <span />
            )}
            <ol className="flex gap-1">
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <li key={n}>
                  <Link
                    to={pageHref(n)}
                    aria-current={n === current ? 'page' : undefined}
                    className={cn(
                      'inline-flex size-11 items-center justify-center rounded-full text-sm font-medium',
                      n === current ? 'bg-ink text-white' : 'text-ink hover:bg-brand-50',
                    )}
                  >
                    {n}
                  </Link>
                </li>
              ))}
            </ol>
            {current < pages ? (
              <Link
                to={pageHref(current + 1)}
                className="inline-flex min-h-11 items-center gap-2 font-medium text-ink"
              >
                Next <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4" />
              </Link>
            ) : (
              <span />
            )}
          </nav>
        )}
      </Section>
    </>
  )
}
