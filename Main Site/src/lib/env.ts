const trimSlash = (value: string) => value.replace(/\/+$/, '')

export const env = {
  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) ?? '',
  siteUrl: trimSlash(
    (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://www.diplopharma.com',
  ),
  gaId: (import.meta.env.VITE_GA_ID as string | undefined) ?? '',
}
