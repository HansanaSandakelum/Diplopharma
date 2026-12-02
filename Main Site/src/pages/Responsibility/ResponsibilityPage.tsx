import { Check, Download, FileText } from 'lucide-react'
import { GlassArt } from '@/components/art/GlassArt'
import { PageHero } from '@/components/layout/PageHero'
import { Section, SectionHeader } from '@/components/layout/Section'
import { Seo } from '@/components/layout/Seo'
import { CountUp } from '@/components/motion/CountUp'
import { Float } from '@/components/motion/Float'
import { Reveal } from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { CtaPanel } from '@/components/sections/CtaPanel'
import { Button } from '@/components/ui/Button'
import { IconChip } from '@/components/ui/IconChip'
import { pillars, reports, responsibilityHero } from '@/data/responsibility'
import { site } from '@/data/site'
import { responsibilityStats } from '@/data/stats'
import { cn } from '@/lib/cn'

export default function ResponsibilityPage() {
  return (
    <>
      <Seo
        title="Sustainability & Responsibility"
        description={responsibilityHero.body}
        path="/responsibility"
      />
      <PageHero
        eyebrow={responsibilityHero.eyebrow}
        title={responsibilityHero.title}
        body={responsibilityHero.body}
        art="bubbles"
      />

      {/* Pillars */}
      <Section variant="surface">
        <SectionHeader eyebrow="Our Pillars" title={'Four commitments,\nmeasured every year.'} />
        <div className="mt-16 space-y-6">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.id}>
              <article
                id={pillar.id}
                className="grid scroll-mt-28 items-center gap-8 overflow-hidden rounded-[var(--radius-card)] border border-line bg-canvas p-8 md:grid-cols-2 md:p-12"
              >
                <div className={cn(i % 2 === 1 && 'md:order-2')}>
                  <IconChip icon={pillar.icon} size="lg" />
                  <h3 className="mt-6 text-[1.75rem] leading-tight">{pillar.title}</h3>
                  <p className="mt-3 text-lg text-ink-soft">{pillar.body}</p>
                  {pillar.points && (
                    <ul className="mt-6 space-y-3">
                      {pillar.points.map((point) => (
                        <li key={point} className="flex items-start gap-3 text-ink">
                          <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                            <Check aria-hidden="true" strokeWidth={2} className="size-3.5" />
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <Float className="mx-auto w-full max-w-xs" duration={7 + i}>
                  <GlassArt name={pillar.art} />
                </Float>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Metrics */}
      <Section variant="tint">
        <SectionHeader
          eyebrow="Progress"
          title="How we are doing."
          body="Placeholder metrics — to be replaced with audited figures from the latest report."
        />
        <Stagger as="ul" className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {responsibilityStats.map((stat) => (
            <StaggerItem
              as="li"
              key={stat.label}
              className="rounded-[var(--radius-card)] bg-white p-7 shadow-card"
            >
              <p className="font-display text-5xl font-medium tracking-[-0.03em] text-ink">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-4 text-ink-soft">{stat.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Reports */}
      <Section variant="canvas">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Reports"
              title="Read the detail."
              body="Our policies, data and progress reports in full."
            />
            <Reveal className="mt-8">
              <Button href={site.codeOfConductUrl} variant="secondary" arrow>
                Code of conduct
              </Button>
            </Reveal>
          </div>
          <Stagger as="ul" className="border-t border-line lg:col-span-7">
            {reports.map((report) => (
              <StaggerItem as="li" key={report.label} className="border-b border-line">
                <a
                  href={report.href}
                  className="group flex min-h-20 items-center gap-4 py-4 transition-colors hover:text-brand-700"
                  download
                >
                  <FileText
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className="size-7 shrink-0 text-brand-600"
                  />
                  <span className="flex-1">
                    <span className="block font-medium text-ink group-hover:text-brand-700">
                      {report.label}
                    </span>
                    <span className="text-sm text-muted">{report.meta}</span>
                  </span>
                  <span className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-white transition-colors group-hover:bg-ink group-hover:text-white">
                    <Download aria-hidden="true" strokeWidth={1.5} className="size-4" />
                    <span className="sr-only">Download</span>
                  </span>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <CtaPanel />
    </>
  )
}
