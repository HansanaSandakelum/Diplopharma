import { ArrowLeft, Link2, Mail } from 'lucide-react'
import { Fragment, type ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { Container } from '@/components/layout/Container'
import { Seo } from '@/components/layout/Seo'
import { Reveal } from '@/components/motion/Reveal'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { InsightsGrid } from '@/components/sections/InsightsGrid'
import { Badge } from '@/components/ui/Badge'
import { KeepEnglish } from '@/components/ui/KeepEnglish'
import { Media } from '@/components/ui/Media'
import { useToast } from '@/components/ui/toastContext'
import { getInsight, insights } from '@/data/insights'
import { formatDate, readingTime } from '@/lib/formatters'
import { absoluteUrl, articleJsonLd } from '@/lib/seo'
import { NotFoundContent } from '@/pages/NotFound/NotFoundPage'
import type { ArticleBlock, RichText as RichTextValue } from '@/types/content'

const plainText = (value: RichTextValue): string =>
  typeof value === 'string'
    ? value
    : value.map((part) => (typeof part === 'string' ? part : part.text)).join('')

const blockText = (block: ArticleBlock): string =>
  block.type === 'ul' ? block.items.map(plainText).join(' ') : plainText(block.text)

/** Site paths use the router; full web addresses open in a new tab. */
function TextLink({ href, children }: { href: string; children: ReactNode }) {
  if (!/^https?:\/\//.test(href)) return <Link to={href}>{children}</Link>
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

function RichText({ value }: { value: RichTextValue }) {
  if (typeof value === 'string') return <KeepEnglish text={value} />
  return value.map((part, i) => {
    if (typeof part === 'string') return <KeepEnglish key={i} text={part} />
    const text = part.bold ? (
      <strong className="font-semibold text-ink">
        <KeepEnglish text={part.text} />
      </strong>
    ) : (
      <KeepEnglish text={part.text} />
    )
    return part.href ? (
      <TextLink key={i} href={part.href}>
        {text}
      </TextLink>
    ) : (
      <Fragment key={i}>{text}</Fragment>
    )
  })
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case 'h2':
      return (
        <h2>
          <KeepEnglish text={block.text} />
        </h2>
      )
    case 'quote':
      return (
        <blockquote>
          <p>
            “<KeepEnglish text={block.text} />”
          </p>
          {block.cite && (
            <footer className="mt-3 font-sans text-sm text-muted not-italic">
              — <KeepEnglish text={block.cite} />
            </footer>
          )}
        </blockquote>
      )
    case 'ul':
      return (
        <ul>
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText value={item} />
            </li>
          ))}
        </ul>
      )
    default:
      return (
        <p>
          <RichText value={block.text} />
        </p>
      )
  }
}

const shareBtn =
  'inline-flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-brand-300 hover:bg-brand-50'

export default function ArticlePage() {
  const { slug = '' } = useParams()
  const toast = useToast()
  const article = getInsight(slug)
  if (!article) return <NotFoundContent />

  const url = absoluteUrl(`/news/${article.slug}`)
  const related = insights
    .filter(
      (i) =>
        i.slug !== article.slug &&
        (i.category === article.category || i.areas?.some((a) => article.areas?.includes(a))),
    )
    .slice(0, 2)

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url)
      toast({ title: 'Link copied' })
    } catch {
      toast({ tone: 'error', title: 'Couldn’t copy the link' })
    }
  }

  return (
    <>
      <Seo
        title={article.title}
        description={article.excerpt}
        path={`/news/${article.slug}`}
        type="article"
        image={article.image.src}
        jsonLd={articleJsonLd(article)}
      />
      <article>
        <header className="bg-canvas pt-36 pb-12 md:pt-44">
          <Container className="max-w-4xl">
            <Link
              to="/news"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink-soft hover:text-ink"
            >
              <ArrowLeft aria-hidden="true" strokeWidth={1.5} className="size-4" />
              News & Insights
            </Link>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-muted">
              <Badge>{article.category}</Badge>
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{readingTime(article.body.map(blockText))}</span>
            </div>
            <SplitHeading
              as="h1"
              text={article.title}
              immediate
              className="mt-6 text-[clamp(2rem,4.4vw,3.75rem)]"
            />
            <p className="mt-6 text-xl text-ink-soft">
              <KeepEnglish text={article.excerpt} />
            </p>
            <p className="mt-6 text-sm text-muted">
              By <KeepEnglish text={article.author} />
            </p>
          </Container>
        </header>

        <Container className="max-w-6xl">
          <Reveal>
            <Media
              image={article.image}
              priority
              className="aspect-[16/8] w-full rounded-[28px]"
              sizes="(min-width: 1280px) 1152px, 100vw"
            />
          </Reveal>
        </Container>

        <Container className="grid max-w-4xl gap-10 py-16 md:grid-cols-[1fr_auto] md:py-20">
          <div className="prose-dp text-lg text-ink-soft">
            {article.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}
            {article.sources && (
              <section className="mt-12 border-t border-line pt-8 text-base">
                <h2 className="mt-0 text-xl">Sources</h2>
                <ol className="mt-4 list-decimal pl-6">
                  {article.sources.map((source) => (
                    <li key={source.href}>
                      <TextLink href={source.href}>
                        <KeepEnglish text={source.label} />
                      </TextLink>
                    </li>
                  ))}
                </ol>
              </section>
            )}
            {article.note && (
              <p className="mt-8 border-t border-line pt-6 text-sm text-muted">
                <KeepEnglish text={article.note} />
              </p>
            )}
          </div>
          <aside aria-label="Share this article" className="md:order-first">
            <div className="flex gap-2 md:sticky md:top-28 md:flex-col">
              <a
                className={shareBtn}
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="text-xs font-semibold">in</span>
                <span className="sr-only">Share on LinkedIn (opens in a new tab)</span>
              </a>
              <a
                className={shareBtn}
                href={`https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(article.title)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="text-sm font-semibold">X</span>
                <span className="sr-only">Share on X (opens in a new tab)</span>
              </a>
              <a
                className={shareBtn}
                href={`mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(url)}`}
              >
                <Mail aria-hidden="true" strokeWidth={1.5} className="size-4" />
                <span className="sr-only">Share by email</span>
              </a>
              <button type="button" className={shareBtn} onClick={copyLink}>
                <Link2 aria-hidden="true" strokeWidth={1.5} className="size-4" />
                <span className="sr-only">Copy link</span>
              </button>
            </div>
          </aside>
        </Container>
      </article>

      {related.length > 0 && (
        <InsightsGrid
          items={related}
          eyebrow="Keep reading"
          title="Related articles"
          variant="canvas"
        />
      )}
    </>
  )
}
