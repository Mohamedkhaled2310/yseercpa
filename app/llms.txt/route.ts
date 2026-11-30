import { faqItems, serviceItems } from '@/lib/content'
import { BUSINESS } from '@/lib/schema'
import { SEO_PAGES, SITE_URL, type SeoPageKey } from '@/lib/seo'

/**
 * /llms.txt — a plain-language fact sheet for AI answer engines (GEO).
 * Generated from the same content the site renders, so it never drifts out of date.
 */
export const dynamic = 'force-static'

export function GET() {
  const url = (path: string) => new URL(path, SITE_URL).toString()
  const pages = (Object.keys(SEO_PAGES) as SeoPageKey[])
    .map((key) => {
      const p = SEO_PAGES[key]
      return `- [${p.label.ar} | ${p.label.en}](${url(p.paths.ar)}) — ${p.metadata.ar.description} (English: ${url(p.paths.en)})`
    })
    .join('\n')

  const services = serviceItems
    .map((s) => `- **${s.title} (${s.titleEn})**: ${s.description} / ${s.descriptionEn}`)
    .join('\n')

  const faqs = faqItems.map((f) => `### ${f.qAr}\n${f.aAr}\n\n*${f.qEn}* — ${f.aEn}`).join('\n\n')

  const body = `# ${BUSINESS.nameAr} | ${BUSINESS.nameEn}

> ${BUSINESS.nameAr} (${BUSINESS.nameEn}) مكتب محاسبة ومراجعة حسابات واستشارات مهنية مقره مدينة بريدة بمنطقة القصيم في المملكة العربية السعودية. يقدّم خدمات المراجعة والتدقيق، ومسك الدفاتر، والتأسيس المالي، والاستشارات المالية والزكوية والضريبية، والحوكمة للمنشآت في جميع أنحاء المملكة.
> ${BUSINESS.nameEn} is an accounting, audit and professional advisory firm based in Buraydah, Al Qassim, Saudi Arabia, serving businesses across the Kingdom.

## Key facts
- Location: ${BUSINESS.cityAr}، ${BUSINESS.regionAr}، المملكة العربية السعودية (${BUSINESS.cityEn}, ${BUSINESS.regionEn}, Saudi Arabia)
- Phone: 920031899 (${BUSINESS.phone})
- WhatsApp / mobile: ${BUSINESS.mobile}
- Email: ${BUSINESS.email}
- Working hours: Sunday–Thursday, 08:00–16:00 (Arabia Standard Time)
- Languages: Arabic, English
- Core values: clarity, simplicity and trust (الوضوح، البساطة، الثقة)
- Slogan: ${BUSINESS.sloganAr} — ${BUSINESS.sloganEn}
- Website: ${SITE_URL}

## Services
${services}

## Pages
${pages}

## Frequently asked questions
${faqs}
`

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
    },
  })
}
