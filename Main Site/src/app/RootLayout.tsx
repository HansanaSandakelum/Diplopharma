import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useLocation, useOutlet } from 'react-router'
import { CookieBanner } from '@/components/layout/CookieBanner'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { SkipLink } from '@/components/layout/SkipLink'
import { useLenis } from '@/hooks/useLenis'
import { EASE_OUT } from '@/lib/motion'
import { organizationJsonLd } from '@/lib/seo'

/** Keeps the outgoing page's element alive while it fades out. */
function FrozenOutlet() {
  const outlet = useOutlet()
  const [frozen] = useState(outlet)
  return frozen
}

function scrollToHash(hash: string, lenis: ReturnType<typeof useLenis>) {
  const el = document.getElementById(decodeURIComponent(hash.slice(1)))
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -96 })
  else el.scrollIntoView({ block: 'start' })
}

export function RootLayout() {
  const location = useLocation()
  const lenis = useLenis()

  // Same-page hash links (e.g. /careers#roles while already on /careers)
  useEffect(() => {
    if (!location.hash) return
    const id = window.setTimeout(() => scrollToHash(location.hash, lenis), 450)
    return () => window.clearTimeout(id)
  }, [location.key, location.hash, lenis])

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(organizationJsonLd())}</script>
      </Helmet>
      <SkipLink />
      <Header />
      <AnimatePresence
        mode="wait"
        initial={false}
        onExitComplete={() => {
          if (location.hash) return
          if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
          else window.scrollTo(0, 0)
        }}
      >
        <motion.main
          id="main"
          tabIndex={-1}
          key={location.pathname}
          className="outline-none"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE_OUT } }}
          exit={{ opacity: 0, transition: { duration: 0.18 } }}
        >
          <FrozenOutlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
      <CookieBanner />
    </>
  )
}
