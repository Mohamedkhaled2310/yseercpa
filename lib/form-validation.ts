import { DEFAULT_COUNTRY, isValidNationalNumber } from '@/lib/phone'

/**
 * Validation shared by the contact / careers forms (client) and /api/contact (server),
 * so both sides always apply exactly the same rules and messages.
 */

export type FormKind = 'quote' | 'career'
export type FieldErrors = Record<string, { ar: string; en: string }>

export const LIMITS = { name: 60, email: 120, company: 100, service: 100, details: 2000, detailsMin: 10 } as const

/** Cities offered in the careers form (value = Arabic label, stored and emailed as is). */
export const CITIES = [
  { ar: 'بريدة', en: 'Buraydah' },
  { ar: 'عنيزة', en: 'Unaizah' },
  { ar: 'الرس', en: 'Ar Rass' },
  { ar: 'البكيرية', en: 'Al Bukayriyah' },
  { ar: 'المذنب', en: 'Al Mithnab' },
  { ar: 'الرياض', en: 'Riyadh' },
  { ar: 'جدة', en: 'Jeddah' },
  { ar: 'مكة المكرمة', en: 'Makkah' },
  { ar: 'المدينة المنورة', en: 'Madinah' },
  { ar: 'الدمام', en: 'Dammam' },
  { ar: 'الخبر', en: 'Khobar' },
  { ar: 'الظهران', en: 'Dhahran' },
  { ar: 'الأحساء', en: 'Al Ahsa' },
  { ar: 'الجبيل', en: 'Jubail' },
  { ar: 'القطيف', en: 'Qatif' },
  { ar: 'حفر الباطن', en: 'Hafar Al Batin' },
  { ar: 'حائل', en: 'Hail' },
  { ar: 'تبوك', en: 'Tabuk' },
  { ar: 'الطائف', en: 'Taif' },
  { ar: 'ينبع', en: 'Yanbu' },
  { ar: 'أبها', en: 'Abha' },
  { ar: 'خميس مشيط', en: 'Khamis Mushait' },
  { ar: 'جازان', en: 'Jazan' },
  { ar: 'نجران', en: 'Najran' },
  { ar: 'الباحة', en: 'Al Baha' },
  { ar: 'سكاكا', en: 'Sakaka' },
  { ar: 'عرعر', en: 'Arar' },
  { ar: 'مدينة أخرى', en: 'Other city' },
  { ar: 'خارج المملكة', en: 'Outside Saudi Arabia' },
] as const

export const EXPERIENCE = [
  { ar: '0 - 1 سنة', en: '0 - 1 year' },
  { ar: '1 - 3 سنوات', en: '1 - 3 years' },
  { ar: '3 - 5 سنوات', en: '3 - 5 years' },
  { ar: '5 - 10 سنوات', en: '5 - 10 years' },
  { ar: 'أكثر من 10 سنوات', en: '10+ years' },
] as const

/** CV upload: PDF or Word, max 4 MB (stays under serverless request-body limits). */
export const CV_MAX_BYTES = 4 * 1024 * 1024
export const CV_EXTENSIONS = ['pdf', 'doc', 'docx'] as const
export const CV_ACCEPT = '.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document'

export type CvMeta = { name: string; size: number } | null

export function validateCv(cv: CvMeta): FieldErrors[string] | undefined {
  if (!cv) return { ar: 'فضلاً أرفق سيرتك الذاتية', en: 'Please attach your CV' }
  const ext = cv.name.split('.').pop()?.toLowerCase() ?? ''
  if (!(CV_EXTENSIONS as readonly string[]).includes(ext)) return { ar: 'صيغة الملف غير مدعومة، ارفع ملف PDF أو Word', en: 'Unsupported file type, upload a PDF or Word file' }
  if (cv.size > CV_MAX_BYTES) return { ar: 'حجم الملف أكبر من 4 ميجابايت', en: 'File is larger than 4 MB' }
  if (cv.size === 0) return { ar: 'الملف فارغ، اختر ملفًا آخر', en: 'The file is empty, choose another one' }
}

export { toLatinDigits as normalizeDigits } from '@/lib/phone'

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) && value.length <= LIMITS.email
}

const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M}\s'.-]*$/u

const msg = {
  required: (ar: string, en: string) => ({ ar: `فضلاً أدخل ${ar}`, en: `Please enter your ${en}` }),
  name: { ar: 'الاسم يجب أن يحتوي على حروف فقط (حرفان على الأقل)', en: 'Name should contain letters only (at least 2)' },
  tooLong: (n: number) => ({ ar: `الحد الأقصى ${n} حرفًا`, en: `Maximum ${n} characters` }),
  phone: { ar: 'رقم الجوال غير صحيح، تأكد من مفتاح الدولة وعدد الأرقام', en: 'Invalid phone number, check the country code and number of digits' },
  email: { ar: 'البريد الإلكتروني غير صحيح، مثال: name@company.com', en: 'Invalid email, e.g. name@company.com' },
  detailsShort: {
    ar: `اكتب تفاصيل أكثر قليلًا (${LIMITS.detailsMin} أحرف على الأقل) لنفهم طلبك`,
    en: `Please add a little more detail (at least ${LIMITS.detailsMin} characters)`,
  },
  choose: (ar: string, en: string) => ({ ar: `فضلاً اختر ${ar}`, en: `Please select your ${en}` }),
}

function checkName(errors: FieldErrors, key: string, value: string, required: boolean, ar: string, en: string) {
  if (!value) {
    if (required) errors[key] = msg.required(ar, en)
    return
  }
  if (value.length > LIMITS.name) errors[key] = msg.tooLong(LIMITS.name)
  else if (value.replace(/\s/g, '').length < 2 || !NAME_RE.test(value)) errors[key] = msg.name
}

/** Validates one form's values (and the CV for job applications). Returns an empty object when everything is valid. */
export function validateForm(kind: FormKind, values: Record<string, string>, cv: CvMeta = null): FieldErrors {
  const v = (key: string) => (values[key] ?? '').trim()
  const errors: FieldErrors = {}

  if (kind === 'quote') {
    checkName(errors, 'firstName', v('firstName'), true, 'الاسم الأول', 'first name')
    checkName(errors, 'lastName', v('lastName'), false, 'اسم العائلة', 'family name')
    if (v('company').length > LIMITS.company) errors.company = msg.tooLong(LIMITS.company)
  } else {
    checkName(errors, 'name', v('name'), true, 'الاسم الكامل', 'full name')
    if (!CITIES.some((c) => c.ar === v('city'))) errors.city = msg.choose('المدينة', 'city')
    const position = v('position')
    if (!position) errors.position = msg.required('الوظيفة المتقدم لها', 'position')
    else if (position.length > LIMITS.service) errors.position = msg.tooLong(LIMITS.service)
    if (!EXPERIENCE.some((e) => e.ar === v('experience'))) errors.experience = msg.choose('سنوات الخبرة', 'years of experience')
    const cvError = validateCv(cv)
    if (cvError) errors.cv = cvError
  }

  const phone = v('phone')
  if (!phone) errors.phone = msg.required('رقم الجوال', 'phone number')
  else if (!isValidNationalNumber(v('phoneCountry') || DEFAULT_COUNTRY, phone)) errors.phone = msg.phone

  const email = v('email')
  // Email is required for job applications (to reply with next steps), optional for quotes
  if (!email) {
    if (kind === 'career') errors.email = msg.required('البريد الإلكتروني', 'email address')
  } else if (!isValidEmail(email)) errors.email = msg.email

  const details = v('details')
  // Request details are required for quotes; the short bio is optional for job applications (the CV covers it)
  if (!details) {
    if (kind === 'quote') errors.details = msg.required('تفاصيل الطلب', 'request details')
  } else if (kind === 'quote' && details.length < LIMITS.detailsMin) errors.details = msg.detailsShort
  else if (details.length > LIMITS.details) errors.details = msg.tooLong(LIMITS.details)

  return errors
}
