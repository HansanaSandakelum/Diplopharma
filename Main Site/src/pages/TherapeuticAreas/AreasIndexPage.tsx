import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { PageHero } from '@/components/layout/PageHero'
import { Section } from '@/components/layout/Section'
import { Seo } from '@/components/layout/Seo'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { CtaPanel } from '@/components/sections/CtaPanel'
import { IconChip } from '@/components/ui/IconChip'
import { Media } from '@/components/ui/Media'
import { therapeuticAreas } from '@/data/therapeuticAreas'

export default function AreasIndexPage() {
  return (
    <>
      <Seo
        title="Therapeutic Areas"
        description="Diplo Pharma's six focus areas: three skin and cosmetic care areas available now, and three medicine areas in development."
        path="/therapeutic-areas"
      />
      <PageHero
        eyebrow="Our Focus"
        title={'Care for skin today.\nMedicines for tomorrow.'}
        body="We began with skin, and skin care is still at the heart of what we do. Our cosmetic range is made today in our certified unit in Mawanella. Our pharmaceutical range is the next chapter, now being developed at our new facility."
        art="molecule"
      />
      <Section variant="surface">
        <h2 className="sr-only">Our therapeutic areas</h2>
        <Stagger as="ul" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {therapeuticAreas.map((area) => (
            <StaggerItem as="li" key={area.slug}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white shadow-card transition-[transform,box-shadow] duration-300 ease-out-quint hover:-translate-y-1 hover:shadow-card-hover">
                <div className="overflow-hidden">
                  <Media
                    image={area.image}
                    showHint={false}
                    className="aspect-[16/10] w-full transition-transform duration-700 ease-out-quint group-hover:scale-[1.04]"
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <IconChip icon={area.icon} />
                  <h3 className="mt-5 text-h3">
                    <Link
                      to={`/therapeutic-areas/${area.slug}`}
                      className="after:absolute after:inset-0 after:content-['']"
                    >
                      {area.title}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-ink-soft">{area.short}</p>
                  <span
                    aria-hidden="true"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink"
                  >
                    Learn more
                    <ArrowRight
                      strokeWidth={1.75}
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
      <CtaPanel />
    </>
  )
}
