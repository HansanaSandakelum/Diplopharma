import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { Badge } from '@/components/ui/Badge'
import { KeepEnglish } from '@/components/ui/KeepEnglish'
import { Media } from '@/components/ui/Media'
import { cn } from '@/lib/cn'
import { formatDate } from '@/lib/formatters'
import type { Insight } from '@/types/content'

interface ArticleCardProps {
  article: Insight
  size?: 'lg' | 'md'
  headingLevel?: 'h2' | 'h3'
  className?: string
}

/** News/insight card. The whole card is clickable through a stretched link on the title. */
export function ArticleCard({
  article,
  size = 'md',
  headingLevel = 'h3',
  className,
}: ArticleCardProps) {
  const Heading = headingLevel
  return (
    <article className={cn('group relative flex flex-col', className)}>
      <div className="overflow-hidden rounded-[var(--radius-card)]">
        <Media
          image={article.image}
          showHint={false}
          className={cn(
            'w-full transition-transform duration-700 ease-out-quint group-hover:scale-[1.04]',
            size === 'lg' ? 'aspect-[16/10]' : 'aspect-[4/3]',
          )}
          sizes={
            size === 'lg' ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 33vw, 100vw'
          }
        />
      </div>
      <div className="mt-6 flex items-center gap-3 text-sm text-muted">
        <Badge>{article.category}</Badge>
        <time dateTime={article.date}>{formatDate(article.date)}</time>
      </div>
      <Heading className={cn('mt-4', size === 'lg' ? 'text-[1.625rem] leading-tight' : 'text-h3')}>
        <Link
          to={`/news/${article.slug}`}
          className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-focus-within:underline"
        >
          <KeepEnglish text={article.title} />
        </Link>
      </Heading>
      <p className="mt-3 line-clamp-3 text-ink-soft">
        <KeepEnglish text={article.excerpt} />
      </p>
      <span
        aria-hidden="true"
        className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ink"
      >
        Read more
        <ArrowRight
          strokeWidth={1.75}
          className="size-4 transition-transform duration-300 ease-out-quint group-hover:translate-x-1"
        />
      </span>
    </article>
  )
}
