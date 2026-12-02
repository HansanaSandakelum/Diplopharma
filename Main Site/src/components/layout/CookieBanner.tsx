import { AnimatePresence, motion } from 'motion/react'
import { Cookie } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { loadAnalytics, onOpenCookieSettings, readConsent, writeConsent } from '@/lib/consent'
import { EASE_OUT } from '@/lib/motion'

/** Accept / Reject / Preferences. Analytics loads only after an explicit accept. */
export function CookieBanner() {
  const [visible, setVisible] = useState(() => readConsent() === null)
  const [prefsOpen, setPrefsOpen] = useState(false)
  const [analytics, setAnalytics] = useState(() => readConsent()?.analytics ?? false)

  useEffect(() => {
    if (readConsent()?.analytics) loadAnalytics()
    return onOpenCookieSettings(() => {
      setAnalytics(readConsent()?.analytics ?? false)
      setPrefsOpen(true)
    })
  }, [])

  const decide = (value: boolean) => {
    writeConsent(value)
    setAnalytics(value)
    setVisible(false)
    setPrefsOpen(false)
  }

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.section
            aria-label="Cookie consent"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.6 }}
            className="glass fixed inset-x-3 bottom-3 z-[70] rounded-2xl p-5 shadow-glass sm:inset-x-auto sm:right-4 sm:bottom-4 sm:max-w-md"
          >
            <div className="flex items-start gap-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                <Cookie aria-hidden="true" strokeWidth={1.5} className="size-5" />
              </span>
              <div>
                <h2 className="font-sans text-base font-semibold">Your privacy</h2>
                <p className="mt-1 text-sm text-ink-soft">
                  We use essential cookies to run this site and, with your permission, analytics
                  cookies to improve it. Read our{' '}
                  <Link to="/cookies" className="text-brand-700 underline underline-offset-4">
                    cookie policy
                  </Link>
                  .
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button size="sm" onClick={() => decide(true)}>
                Accept all
              </Button>
              <Button size="sm" variant="secondary" onClick={() => decide(false)}>
                Reject
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setPrefsOpen(true)}>
                Preferences
              </Button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <Dialog
        open={prefsOpen}
        onOpenChange={setPrefsOpen}
        title="Cookie preferences"
        description="Choose which cookies we may use. You can change this at any time from the footer."
      >
        <div className="divide-y divide-line rounded-xl border border-line">
          <div className="flex items-start justify-between gap-4 p-4">
            <div>
              <p className="font-medium text-ink">Strictly necessary</p>
              <p className="mt-1 text-sm text-ink-soft">
                Needed for the site to work, such as remembering this choice.
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-800">
              Always on
            </span>
          </div>
          <label className="flex cursor-pointer items-start justify-between gap-4 p-4">
            <span>
              <span className="block font-medium text-ink">Analytics</span>
              <span className="mt-1 block text-sm text-ink-soft">
                Anonymous statistics that help us understand which pages are useful.
              </span>
            </span>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="mt-1 size-5 shrink-0 accent-[var(--color-brand-600)]"
            />
          </label>
        </div>
        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <Button variant="secondary" onClick={() => decide(false)}>
            Reject all
          </Button>
          <Button onClick={() => decide(analytics)}>Save preferences</Button>
        </div>
      </Dialog>
    </>
  )
}
