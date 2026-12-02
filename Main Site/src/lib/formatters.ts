const dateFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
})

export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(`${iso}T00:00:00`))
}

/** Rough reading time from the word count of an article's text blocks. */
export function readingTime(texts: string[]): string {
  const words = texts.join(' ').split(/\s+/).filter(Boolean).length
  return `${Math.max(1, Math.round(words / 220))} min read`
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value)
}
