import { Section, SectionHeader } from '@/components/layout/Section'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { Button } from '@/components/ui/Button'
import { insightsHeading } from '@/data/home'
import { insights } from '@/data/insights'
import type { Insight } from '@/types/content'
import { ArticleCard } from './ArticleCard'

interface InsightsGridProps {
  items?: Insight[]
  eyebrow?: string
  title?: string
  variant?: 'canvas' | 'surface'
}

export function InsightsGrid({
  items = insights.filter((i) => i.featured).slice(0, 2),
  eyebrow = insightsHeading.eyebrow,
  title = insightsHeading.title,
  variant = 'surface',
}: InsightsGridProps) {
  if (items.length === 0) return null
  return (
    <Section variant={variant}>
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        aside={
          <Button to={insightsHeading.cta.to} variant="secondary" arrow className="lg:float-right">
            {insightsHeading.cta.label}
          </Button>
        }
      />
      <Stagger className="mt-14 grid gap-12 md:grid-cols-2 md:gap-8">
        {items.map((article) => (
          <StaggerItem key={article.slug}>
            <ArticleCard article={article} size="lg" />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
