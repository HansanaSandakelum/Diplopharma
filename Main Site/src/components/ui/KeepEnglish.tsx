import { cosmeticProducts } from '@/data/cosmetics'
import { pipeline } from '@/data/pipeline'
import { site } from '@/data/site'

const productNames = [...pipeline.map((p) => p.code), ...cosmeticProducts.map((p) => p.name)]

/** Longest first, so "Urea + Lactic Acid" wins over "Urea". */
const terms = [
  ...new Set([
    site.legalName,
    site.name,
    'Diplo',
    ...productNames,
    // Each ingredient of a combined name also counts alone.
    ...productNames.flatMap((name) => name.split(' + ')),
  ]),
].sort((a, b) => b.length - a.length)

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Strengths and pack sizes, e.g. "0.05% w/w", "125 mg/5 ml", "60–100 ml", "SPF 50+". */
const number = String.raw`\d[\d.,]*(?:\s?[–-]\s?\d[\d.,]*)?`
const unit = String.raw`(?:%(?:\s?w/[wv])?|(?:mg|ml|g)(?:/(?:\d[\d.,]*\s?)?(?:mg|ml|g))?)`
const measure = String.raw`SPF\s?\d+\+?|${number}\s?${unit}|w/[wv]`

const pattern = `(?:${terms.map(escapeRegExp).join('|')}|${measure})(?![\\p{L}\\p{N}])`
const wordCharAtEnd = /[\p{L}\p{N}]$/u

interface Part {
  text: string
  keep: boolean
}

function splitText(text: string): Part[] {
  const regex = new RegExp(pattern, 'giu')
  const parts: Part[] = []
  let end = 0
  for (let match = regex.exec(text); match; match = regex.exec(text)) {
    // Whole words only. Checked here because older Safari versions have no regex lookbehind.
    if (wordCharAtEnd.test(text.slice(0, match.index))) {
      regex.lastIndex = match.index + 1
      continue
    }
    if (match.index > end) parts.push({ text: text.slice(end, match.index), keep: false })
    parts.push({ text: match[0], keep: true })
    end = regex.lastIndex
  }
  if (end < text.length) parts.push({ text: text.slice(end), keep: false })
  return parts
}

/**
 * Text in which product names, strengths, pack sizes and the company name are never
 * translated by the language switcher. Inside a flex container, wrap it in a <span>.
 */
export function KeepEnglish({ text }: { text: string }) {
  return splitText(text).map((part, i) =>
    part.keep ? (
      <span key={i} translate="no" className="notranslate">
        {part.text}
      </span>
    ) : (
      part.text
    ),
  )
}
