import { Container } from '@/components/layout/Container'
import { Seo } from '@/components/layout/Seo'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { KeepEnglish } from '@/components/ui/KeepEnglish'
import { getLegalDoc } from '@/data/legal'
import { openCookieSettings } from '@/lib/consent'
import type { LegalDoc } from '@/types/content'

export function LegalPage({ slug }: { slug: LegalDoc['slug'] }) {
  const doc = getLegalDoc(slug)
  return (
    <>
      <Seo title={doc.title} description={doc.intro} path={`/${doc.slug}`} />
      <section className="bg-canvas pt-36 pb-12 md:pt-44">
        <Container className="max-w-4xl">
          <Eyebrow className="mb-6">Legal</Eyebrow>
          <SplitHeading as="h1" text={doc.title} immediate />
          <p className="mt-6 text-sm text-muted">Last updated: {doc.updated}</p>
        </Container>
      </section>
      <section className="bg-surface py-16 md:py-20">
        <Container className="max-w-4xl">
          <div className="prose-dp text-lg text-ink-soft">
            <p className="text-xl text-ink">
              <KeepEnglish text={doc.intro} />
            </p>
            {doc.sections.map((section) => (
              <div key={section.heading}>
                <h2>{section.heading}</h2>
                {section.body.map((p) => (
                  <p key={p} className="mt-4">
                    <KeepEnglish text={p} />
                  </p>
                ))}
              </div>
            ))}
            {slug === 'cookies' && (
              <p>
                <button
                  type="button"
                  onClick={openCookieSettings}
                  className="font-medium text-brand-700 underline underline-offset-4"
                >
                  Open cookie settings
                </button>
              </p>
            )}
          </div>
        </Container>
      </section>
    </>
  )
}
