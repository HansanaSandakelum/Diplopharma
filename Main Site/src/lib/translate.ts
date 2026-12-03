/**
 * Site translation via Google Translate, driven by our own language switcher.
 *
 * The chosen language lives in Google's `googtrans` cookie. The Google script is
 * only loaded when a visitor has picked a language other than English, so
 * English visitors never contact Google.
 */

export const languages = [
  { code: 'en', label: 'English' },
  { code: 'ta', label: 'தமிழ் (Tamil)' },
] as const

export type LangCode = (typeof languages)[number]['code']

const COOKIE = 'googtrans'

export function getLang(): LangCode {
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([a-z-]+)/i)
  const code = match?.[1]
  return languages.some((l) => l.code === code) ? (code as LangCode) : 'en'
}

function writeCookie(value: string, maxAge: number) {
  const base = `${COOKIE}=${value}; path=/; max-age=${maxAge}; SameSite=Lax`
  document.cookie = base
  // Google also reads/writes the cookie on the parent domain; keep both in step.
  const host = location.hostname
  if (host.includes('.') && !/^\d+(\.\d+){3}$/.test(host)) {
    document.cookie = `${base}; domain=.${host}`
  }
}

export function setLang(code: LangCode) {
  if (code === getLang()) return
  if (code === 'en') writeCookie('', 0)
  else writeCookie(`/en/${code}`, 60 * 60 * 24 * 365)
  location.reload()
}

/**
 * Google Translate wraps text in <font> tags, which makes React crash when it later
 * removes or moves those nodes. Make removeChild/insertBefore tolerant of that.
 */
function patchDomForTranslation() {
  const proto = Node.prototype
  const removeChild = proto.removeChild
  proto.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) {
      child.parentNode?.removeChild(child)
      return child
    }
    return removeChild.call(this, child) as T
  }
  const insertBefore = proto.insertBefore
  proto.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return insertBefore.call(this, node, null) as T
    return insertBefore.call(this, node, ref) as T
  }
}

declare global {
  interface Window {
    googleTranslateInit?: () => void
    google?: {
      translate: {
        TranslateElement: new (options: Record<string, unknown>, elementId: string) => unknown
      }
    }
  }
}

/** Call once at startup. Does nothing for English visitors. */
export function initTranslate() {
  if (getLang() === 'en') return

  patchDomForTranslation()

  const holder = document.createElement('div')
  holder.id = 'google_translate_element'
  holder.hidden = true
  document.body.appendChild(holder)

  window.googleTranslateInit = () => {
    new window.google!.translate.TranslateElement(
      {
        pageLanguage: 'en',
        includedLanguages: languages.map((l) => l.code).join(','),
        autoDisplay: false,
      },
      'google_translate_element',
    )
  }

  const script = document.createElement('script')
  script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateInit'
  script.async = true
  document.body.appendChild(script)
}
