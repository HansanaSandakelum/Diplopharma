import { Clock, Mail, MapPin, Phone, ShieldAlert } from 'lucide-react'
import { useState } from 'react'
import { ContactForm } from '@/components/forms/ContactForm'
import { PageHero } from '@/components/layout/PageHero'
import { Section } from '@/components/layout/Section'
import { Seo } from '@/components/layout/Seo'
import { Reveal } from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { KeepEnglish } from '@/components/ui/KeepEnglish'
import { offices, pharmacovigilance } from '@/data/site'

const hq = offices.find((o) => o.coords)

/** OpenStreetMap embed, loaded only when the visitor asks for it (no third-party request before then). */
function OfficeMap() {
  const [show, setShow] = useState(false)
  if (!hq?.coords) return null
  const [lat, lon] = hq.coords
  const d = 0.02
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${lon - d}%2C${lat - d}%2C${lon + d}%2C${lat + d}&layer=mapnik&marker=${lat}%2C${lon}`

  return (
    <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-card)] border border-line bg-tint">
      {show ? (
        <iframe
          title={`Map showing ${hq.name}`}
          src={src}
          loading="lazy"
          className="h-full w-full border-0"
          referrerPolicy="no-referrer"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
          <MapPin aria-hidden="true" strokeWidth={1.25} className="size-10 text-brand-600" />
          <p className="max-w-sm text-sm text-ink-soft">
            The map is provided by OpenStreetMap and loads only when you choose to view it.
          </p>
          <Button variant="secondary" size="sm" onClick={() => setShow(true)}>
            Show map
          </Button>
        </div>
      )}
    </div>
  )
}

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact"
        description="Contact Diplo Pharma International: general enquiries, office locations and how to report a side effect."
        path="/contact"
      />
      <PageHero
        eyebrow="Contact"
        title={'We’d love to\nhear from you.'}
        body="Questions about our science, our company or our medicines? Send us a message and the right team will reply."
      />

      {/* Pharmacovigilance — must stand out */}
      <section id="safety" className="scroll-mt-28 bg-canvas pb-4">
        <div className="mx-auto max-w-site px-gutter md:px-gutter-md">
          <Reveal>
            <div className="grid gap-8 rounded-[var(--radius-card)] bg-ink p-8 text-white md:grid-cols-[auto_1fr] md:p-12">
              <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-aqua-500/15 text-aqua-300">
                <ShieldAlert aria-hidden="true" strokeWidth={1.5} className="size-7" />
              </span>
              <div>
                <h2 className="text-h3 text-white">{pharmacovigilance.heading}</h2>
                <p className="mt-3 max-w-2xl text-brand-100">{pharmacovigilance.body}</p>
                <ul className="mt-8 grid gap-4 sm:grid-cols-3">
                  <li>
                    <a
                      href={`mailto:${pharmacovigilance.email}`}
                      className="flex min-h-11 items-center gap-3 font-medium text-white hover:text-aqua-300"
                    >
                      <Mail aria-hidden="true" strokeWidth={1.5} className="size-5 text-aqua-300" />
                      {pharmacovigilance.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${pharmacovigilance.phone.replace(/\s/g, '')}`}
                      className="flex min-h-11 items-center gap-3 font-medium text-white hover:text-aqua-300"
                    >
                      <Phone
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="size-5 text-aqua-300"
                      />
                      {pharmacovigilance.phone}
                    </a>
                  </li>
                  <li className="flex min-h-11 items-center gap-3 text-brand-100">
                    <Clock aria-hidden="true" strokeWidth={1.5} className="size-5 text-aqua-300" />
                    {pharmacovigilance.hours}
                  </li>
                </ul>
                <p className="mt-6 text-sm text-brand-200">{pharmacovigilance.note}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Section variant="canvas">
        <div className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-card md:p-10">
              <h2 className="text-h3">Send us a message</h2>
              <p className="mt-2 mb-8 text-ink-soft">Fields marked * are required.</p>
              <ContactForm />
            </div>
          </Reveal>
          <div className="space-y-6 lg:col-span-5">
            <OfficeMap />
            <Stagger as="ul" className="grid gap-4">
              {offices.map((office) => (
                <StaggerItem
                  as="li"
                  key={office.name}
                  className="rounded-[var(--radius-card)] border border-line bg-white p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-sans text-base font-semibold">
                      <KeepEnglish text={office.name} />
                    </h3>
                    <Badge>{office.kind}</Badge>
                  </div>
                  <address className="mt-3 text-sm text-ink-soft not-italic">
                    {office.address.join(', ')}
                  </address>
                  <div className="mt-2 flex flex-wrap gap-x-5 text-sm">
                    {office.landline && (
                      <a
                        href={`tel:${office.landline.replace(/\s/g, '')}`}
                        className="inline-flex min-h-11 items-center gap-2 text-ink-soft hover:text-ink"
                      >
                        <Phone
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="size-4 text-brand-600"
                        />
                        {office.landline}
                      </a>
                    )}
                    {office.phone && (
                      <a
                        href={`tel:${office.phone.replace(/\s/g, '')}`}
                        className="inline-flex min-h-11 items-center gap-2 text-ink-soft hover:text-ink"
                      >
                        <Phone
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="size-4 text-brand-600"
                        />
                        {office.phone}
                      </a>
                    )}
                    {office.email && (
                      <a
                        href={`mailto:${office.email}`}
                        className="inline-flex min-h-11 items-center gap-2 text-ink-soft hover:text-ink"
                      >
                        <Mail
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="size-4 text-brand-600"
                        />
                        {office.email}
                      </a>
                    )}
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </Section>
    </>
  )
}
