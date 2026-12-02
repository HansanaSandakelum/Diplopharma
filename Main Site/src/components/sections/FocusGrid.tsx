import { Section, SectionHeader } from '@/components/layout/Section'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { Button } from '@/components/ui/Button'
import { icons } from '@/lib/icons'
import { focusAreas } from '@/data/home'

export function FocusGrid() {
  return (
    <Section variant="canvas">
      <SectionHeader
        eyebrow={focusAreas.eyebrow}
        title={focusAreas.title}
        body={focusAreas.body}
        aside={
          <Button to={focusAreas.cta.to} variant="secondary" arrow>
            {focusAreas.cta.label}
          </Button>
        }
      />
      <Stagger
        as="ul"
        className="mt-16 grid overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface sm:grid-cols-2 lg:grid-cols-3"
      >
        {focusAreas.items.map((item) => {
          const Icon = icons[item.icon]
          return (
            <StaggerItem
              as="li"
              key={item.title}
              className="group -mr-px -mb-px border-r border-b border-line p-8 transition-colors duration-300 hover:bg-brand-50 md:p-10"
            >
              <Icon
                aria-hidden="true"
                strokeWidth={1.25}
                className="size-9 text-brand-600 transition-transform duration-500 ease-out-quint group-hover:-translate-y-1"
              />
              <h3 className="mt-10 text-h3">{item.title}</h3>
              <p className="mt-2 text-ink-soft">{item.body}</p>
            </StaggerItem>
          )
        })}
      </Stagger>
    </Section>
  )
}
