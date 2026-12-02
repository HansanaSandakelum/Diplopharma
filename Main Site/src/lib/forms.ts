import { env } from './env'

export type FormName = 'partner' | 'contact' | 'newsletter'

/**
 * POSTs a form as JSON to VITE_FORM_ENDPOINT (Formspree, a serverless function, …).
 * Without an endpoint (local development) it resolves after a short delay so the
 * success state can be designed and tested.
 */
export async function submitForm(form: FormName, data: Record<string, unknown>): Promise<void> {
  // Honeypot: real people never fill the hidden "website" field.
  if (typeof data.website === 'string' && data.website.trim() !== '') return

  const { website: _honeypot, ...payload } = data
  void _honeypot

  if (!env.formEndpoint) {
    await new Promise((resolve) => setTimeout(resolve, 700))
    return
  }

  const response = await fetch(env.formEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ form, ...payload }),
  })
  if (!response.ok) throw new Error(`Form submission failed (${response.status})`)
}
