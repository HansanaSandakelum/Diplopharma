import { env } from './env'

export interface ConsentState {
  analytics: boolean
  /** ISO timestamp of when the choice was made */
  decidedAt: string
}

const KEY = 'dp-consent-v1'
const OPEN_EVENT = 'dp:open-cookie-settings'

export function readConsent(): ConsentState | null {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as ConsentState) : null
  } catch {
    return null
  }
}

export function writeConsent(analytics: boolean): ConsentState {
  const state: ConsentState = { analytics, decidedAt: new Date().toISOString() }
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* storage unavailable (private mode) — the choice lasts for this visit only */
  }
  if (analytics) loadAnalytics()
  return state
}

/** Lets the footer "Cookie settings" link reopen the banner. */
export function openCookieSettings(): void {
  window.dispatchEvent(new Event(OPEN_EVENT))
}

export function onOpenCookieSettings(handler: () => void): () => void {
  window.addEventListener(OPEN_EVENT, handler)
  return () => window.removeEventListener(OPEN_EVENT, handler)
}

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

let analyticsLoaded = false

/** Injects Google Analytics 4 — only ever called after the visitor consents. */
export function loadAnalytics(): void {
  if (analyticsLoaded || !env.gaId) return
  analyticsLoaded = true
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(env.gaId)}`
  document.head.appendChild(script)
  window.dataLayer = window.dataLayer ?? []
  window.gtag = (...args: unknown[]) => {
    window.dataLayer?.push(args)
  }
  window.gtag('js', new Date())
  window.gtag('config', env.gaId, { anonymize_ip: true })
}
