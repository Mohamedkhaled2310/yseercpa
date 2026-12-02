import { after, NextResponse } from 'next/server'
import { CV_MAX_BYTES, validateForm, type FormKind } from '@/lib/form-validation'
import { countryByIso, DEFAULT_COUNTRY, toE164 } from '@/lib/phone'

/**
 * POST /api/contact — receives the quote and careers forms and emails them to the team.
 *
 * Sending uses the Resend HTTP API (no extra dependency). Set in the hosting dashboard:
 *   RESEND_API_KEY      required in production
 *   CONTACT_TO_EMAIL    inbox that receives requests (default: info@yseercpa.sa)
 *   CONTACT_FROM_EMAIL  verified sender, e.g. "Yseer Website <noreply@yseercpa.sa>"
 * In development without a key the request is logged instead of sent, so the UI can be tested.
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const TO = process.env.CONTACT_TO_EMAIL || 'info@yseercpa.sa'
const FROM = process.env.CONTACT_FROM_EMAIL || 'Yseer Website <noreply@yseercpa.sa>'

// Best-effort anti-spam: 5 submissions per IP per 10 minutes (per server instance)
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > MAX_PER_WINDOW
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)

function referenceNumber() {
  return `YS-${Date.now().toString(36).slice(-4).toUpperCase()}${Math.floor(Math.random() * 1296).toString(36).padStart(2, '0').toUpperCase()}`
}

async function sendEmail(payload: Record<string, unknown>) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`)
}

function emailLayout(title: string, rows: [string, string][], ref: string, footer: string) {
  const body = rows
    .filter(([, value]) => value)
    .map(
      ([label, value]) =>
        `<tr><td style="padding:10px 14px;background:#f4f9f8;color:#4d6662;font-weight:700;width:150px;vertical-align:top">${escapeHtml(label)}</td><td style="padding:10px 14px;color:#183b39;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`
    )
    .join('')
  return `<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;max-width:620px;margin:auto;border:1px solid #dce8e7;border-radius:12px;overflow:hidden">
  <div style="background:#023632;color:#fff;padding:20px 24px"><div style="font-size:18px;font-weight:700">${escapeHtml(title)}</div><div style="opacity:.75;font-size:13px;margin-top:4px">رقم الطلب: ${ref}</div></div>
  <table style="width:100%;border-collapse:separate;border-spacing:0 2px;font-size:14px;padding:12px">${body}</table>
  <div style="padding:14px 24px;color:#7a8c89;font-size:12px;border-top:1px solid #edf3f2">${footer}</div></div>`
}

/** Checks the file's first bytes, not just its name: PDF, legacy Word (OLE) or DOCX (zip). */
function looksLikeCv(bytes: Uint8Array, ext: string) {
  const starts = (sig: number[]) => sig.every((b, i) => bytes[i] === b)
  if (ext === 'pdf') return starts([0x25, 0x50, 0x44, 0x46]) // %PDF
  if (ext === 'docx') return starts([0x50, 0x4b, 0x03, 0x04]) // PK..
  if (ext === 'doc') return starts([0xd0, 0xcf, 0x11, 0xe0])
  return false
}

const CV_MIME: Record<string, string> = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
}

export async function POST(request: Request) {
  // Quotes arrive as JSON; job applications as multipart (they carry the CV file)
  let data: Record<string, unknown>
  let cvFile: File | null = null
  try {
    if ((request.headers.get('content-type') ?? '').includes('multipart/form-data')) {
      const form = await request.formData()
      data = {}
      for (const [key, value] of form.entries()) {
        if (key === 'cv' && typeof value !== 'string') cvFile = value
        else if (typeof value === 'string') data[key] = value
      }
    } else {
      data = await request.json()
    }
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_request' }, { status: 400 })
  }

  const kind: FormKind = data.kind === 'career' ? 'career' : 'quote'
  const language = data.language === 'en' ? 'en' : 'ar'
  const values: Record<string, string> = {}
  for (const key of ['firstName', 'lastName', 'name', 'phone', 'phoneCountry', 'email', 'company', 'service', 'city', 'position', 'experience', 'details']) {
    values[key] = typeof data[key] === 'string' ? (data[key] as string).trim() : ''
  }
  if (!countryByIso(values.phoneCountry)) values.phoneCountry = DEFAULT_COUNTRY

  // Honeypot: real visitors never see or fill this field. Pretend success so bots learn nothing.
  if (typeof data.website === 'string' && data.website.trim()) {
    return NextResponse.json({ ok: true, reference: referenceNumber() })
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown'
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 })
  }

  const errors = validateForm(kind, values, cvFile ? { name: cvFile.name, size: cvFile.size } : null)

  let attachment: { filename: string; content: string; content_type: string } | undefined
  if (kind === 'career' && cvFile && !errors.cv && cvFile.size <= CV_MAX_BYTES) {
    const bytes = new Uint8Array(await cvFile.arrayBuffer())
    const ext = cvFile.name.split('.').pop()?.toLowerCase() ?? ''
    if (!looksLikeCv(bytes, ext)) {
      errors.cv = { ar: 'الملف تالف أو ليس PDF/Word حقيقيًا، جرّب ملفًا آخر', en: 'The file is damaged or not a real PDF/Word document' }
    } else {
      const safeName = (values.name || 'cv').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 40) || 'cv'
      attachment = { filename: `CV-${safeName}.${ext}`, content: Buffer.from(bytes).toString('base64'), content_type: CV_MIME[ext] }
    }
  }

  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: 'validation', fields: errors }, { status: 422 })
  }

  const reference = referenceNumber()
  const phone = toE164(values.phoneCountry, values.phone)
  const name = kind === 'quote' ? `${values.firstName} ${values.lastName}`.trim() : values.name

  const rows: [string, string][] =
    kind === 'quote'
      ? [
          ['الاسم', name],
          ['الجوال', phone],
          ['البريد الإلكتروني', values.email],
          ['الشركة / المنشأة', values.company],
          ['الخدمة المطلوبة', values.service],
          ['تفاصيل الطلب', values.details],
          ['لغة الموقع', language === 'ar' ? 'العربية' : 'English'],
        ]
      : [
          ['الاسم', name],
          ['الجوال', phone],
          ['البريد الإلكتروني', values.email],
          ['المدينة', values.city],
          ['الوظيفة المتقدم لها', values.position],
          ['سنوات الخبرة', values.experience],
          ['السيرة الذاتية', attachment ? `مرفقة: ${attachment.filename}` : ''],
          ['نبذة مختصرة', values.details],
          ['لغة الموقع', language === 'ar' ? 'العربية' : 'English'],
        ]

  const title = kind === 'quote' ? `طلب عرض سعر جديد من ${name}` : `طلب توظيف جديد من ${name}`

  if (!process.env.RESEND_API_KEY) {
    if (process.env.NODE_ENV !== 'production') {
      console.info(`[contact] RESEND_API_KEY not set — would send "${title}" (${reference})`, values, attachment ? `+ ${attachment.filename}` : '')
      return NextResponse.json({ ok: true, reference })
    }
    console.error('[contact] RESEND_API_KEY is not configured')
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 })
  }

  try {
    await sendEmail({
      from: FROM,
      to: [TO],
      reply_to: values.email || undefined,
      subject: `${title} — ${reference}`,
      html: emailLayout(title, rows, reference, 'أُرسل هذا الطلب من نموذج موقع yseercpa.sa'),
      attachments: attachment ? [attachment] : undefined,
    })
  } catch (error) {
    console.error('[contact] send failed', error)
    return NextResponse.json({ ok: false, error: 'send_failed' }, { status: 502 })
  }

  // Courtesy confirmation to the visitor (never blocks the main request)
  if (values.email) {
    const ar = language === 'ar'
    const confirmation =
      kind === 'quote'
        ? ar
          ? `شكرًا لتواصلك مع يسير للاستشارات المهنية. استلمنا طلبك بنجاح، وسيتواصل معك أحد مستشارينا خلال يوم عمل واحد.`
          : `Thank you for contacting Yseer Professional Consulting. We have received your request and one of our advisors will contact you within one business day.`
        : ar
          ? `شكرًا لاهتمامك بالانضمام إلى فريق يسير. استلمنا طلبك وسيراجعه فريقنا، وسنتواصل معك عند توفر فرصة تناسب خبراتك.`
          : `Thank you for your interest in joining Yseer. We have received your application and will contact you when a suitable opportunity is available.`
    const confirmationEmail = {
      from: FROM,
      to: [values.email],
      reply_to: TO,
      subject: ar ? `استلمنا طلبك — ${reference} | يسير للاستشارات المهنية` : `We received your request — ${reference} | Yseer`,
      html: `<div dir="${ar ? 'rtl' : 'ltr'}" style="font-family:Tahoma,Arial,sans-serif;max-width:560px;margin:auto;color:#183b39;line-height:1.9">
<p>${ar ? `مرحبًا ${escapeHtml(name)}،` : `Hello ${escapeHtml(name)},`}</p><p>${confirmation}</p>
<p>${ar ? 'رقم طلبك' : 'Your reference'}: <strong>${reference}</strong></p>
<p style="color:#5f7774;font-size:13px">${ar ? 'أوقات العمل: الأحد – الخميس، 8:00 ص – 4:00 م · هاتف 920031899' : 'Business hours: Sunday – Thursday, 8:00 AM – 4:00 PM · Phone 920031899'}</p>
<p>${ar ? 'مع خالص التحية،<br/>فريق يسير للاستشارات المهنية' : 'Kind regards,<br/>Yseer Professional Consulting'}</p></div>`,
    }
    // Runs after the response is sent, so the visitor never waits for it
    after(() => sendEmail(confirmationEmail).catch((error) => console.error('[contact] confirmation failed', error)))
  }

  return NextResponse.json({ ok: true, reference })
}
