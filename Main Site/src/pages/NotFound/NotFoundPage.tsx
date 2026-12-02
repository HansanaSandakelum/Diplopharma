import { GlassArt } from '@/components/art/GlassArt'
import { Container } from '@/components/layout/Container'
import { Seo } from '@/components/layout/Seo'
import { Float } from '@/components/motion/Float'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'

export function NotFoundContent() {
  return (
    <section className="bg-canvas pt-40 pb-28 md:pt-48">
      <Seo title="Page not found" path="/404" noindex />
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Eyebrow className="mb-6">Error 404</Eyebrow>
          <h1 className="text-h1">This page has moved on.</h1>
          <p className="mt-6 max-w-md text-lg text-ink-soft">
            The link may be out of date, or the page may have been renamed. Try one of these
            instead.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button to="/" arrow>
              Back to home
            </Button>
            <Button to="/science" variant="secondary">
              Our science
            </Button>
            <Button to="/contact" variant="ghost">
              Contact us
            </Button>
          </div>
        </div>
        <Float className="mx-auto w-full max-w-sm">
          <GlassArt name="bubbles" />
        </Float>
      </Container>
    </section>
  )
}

export default function NotFoundPage() {
  return <NotFoundContent />
}
