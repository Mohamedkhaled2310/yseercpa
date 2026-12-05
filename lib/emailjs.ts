import type { FormKind } from '@/lib/form-validation'

/**
 * EmailJS settings. These IDs are public by design (they ship to the browser), so they live
 * in code and work on Vercel with no setup. NEXT_PUBLIC_* env vars can still override them.
 * Lock sending to the site's domain in EmailJS → Account → Security.
 */
const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_ib372yi'
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'HOjRCDGzmToWv8HEF'
const TEMPLATES: Record<FormKind, string> = {
  quote: process.env.NEXT_PUBLIC_EMAILJS_QUOTE_TEMPLATE || 'template_1r2jxnl',
  career: process.env.NEXT_PUBLIC_EMAILJS_CAREER_TEMPLATE || 'template_j5si5qg',
}

const API = 'https://api.emailjs.com/api/v1.0/email'

export class EmailJSError extends Error {
  constructor(public status: number, message: string) {
    super(message)
  }
}

export function referenceNumber() {
  return `YS-${Date.now().toString(36).slice(-4).toUpperCase()}${Math.floor(Math.random() * 1296).toString(36).padStart(2, '0').toUpperCase()}`
}

/**
 * Sends one form through EmailJS. Text-only forms go as JSON; a form with a file goes as
 * multipart so the file reaches the template's variable attachment named after its key.
 */
export async function sendEmail(kind: FormKind, params: Record<string, string>, files: Record<string, File> = {}) {
  const ids = { service_id: SERVICE_ID, template_id: TEMPLATES[kind], user_id: PUBLIC_KEY }
  let res: Response

  if (Object.keys(files).length) {
    const body = new FormData()
    for (const [key, value] of Object.entries({ ...ids, ...params })) body.append(key, value)
    for (const [key, file] of Object.entries(files)) body.append(key, file, file.name)
    res = await fetch(`${API}/send-form`, { method: 'POST', body })
  } else {
    res = await fetch(`${API}/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...ids, template_params: params }),
    })
  }

  if (!res.ok) throw new EmailJSError(res.status, await res.text().catch(() => ''))
}
