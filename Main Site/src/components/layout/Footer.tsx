import { ArrowUpRight, ShieldAlert } from 'lucide-react'
import { lazy, Suspense } from 'react'
import { Link } from 'react-router'
import { KeepEnglish } from '@/components/ui/KeepEnglish'
import { disclaimers, footerNav, legalNav, site, socialLinks } from '@/data/site'
import { openCookieSettings } from '@/lib/consent'
import { Container } from './Container'
import { Logo } from './Logo'

// Loaded separately so the form libraries (react-hook-form + zod) stay out of the main bundle.
const NewsletterForm = lazy(() =>
  import('@/components/forms/NewsletterForm').then((m) => ({ default: m.NewsletterForm })),
)

const linkClass =
  'inline-flex min-h-9 items-center text-[0.9375rem] text-ink-soft transition-colors hover:text-ink'

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface pt-20 pb-10">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-ink-soft">
              <KeepEnglish text={site.description} />
            </p>
            <div className="mt-8 max-w-md">
              <h2 id="newsletter-heading" className="font-sans text-base font-medium">
                Stay up to date
              </h2>
              <p className="mt-1 text-sm text-muted">
                Science news and company updates, once a month.
              </p>
              <Suspense fallback={<div className="mt-4 h-12" aria-hidden="true" />}>
                <NewsletterForm className="mt-4" />
              </Suspense>
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-5"
          >
            {footerNav.map((group) => (
              <div key={group.title}>
                <h2 className="font-sans text-sm font-semibold text-ink">{group.title}</h2>
                <ul className="mt-4 space-y-1">
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className={linkClass}>
                        {/* One flex item, so the words around the name stay together. */}
                        <span>
                          <KeepEnglish text={link.label} />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2 className="font-sans text-sm font-semibold text-ink">Social</h2>
              <ul className="mt-4 space-y-1">
                {socialLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${linkClass} gap-1`}
                    >
                      {link.label}
                      <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="size-3.5" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-16 grid gap-6 rounded-2xl bg-tint p-6 md:grid-cols-[1fr_auto] md:items-center">
          <p className="text-sm text-ink-soft">{disclaimers.medical}</p>
          <Link
            to="/contact#safety"
            className="inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-brand-300 bg-white px-4 text-sm font-medium text-ink transition-colors hover:bg-brand-50"
          >
            <ShieldAlert aria-hidden="true" strokeWidth={1.5} className="size-4 text-brand-600" />
            Report a side effect
          </Link>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} <KeepEnglish text={site.legalName} />. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-1">
            {legalNav
              .filter((item) => item.to !== '/cookies')
              .map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="inline-flex min-h-11 items-center hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            <li>
              <button
                type="button"
                onClick={openCookieSettings}
                className="inline-flex min-h-11 items-center hover:text-ink"
              >
                Cookie settings
              </button>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  )
}
