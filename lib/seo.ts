import type { Metadata } from 'next'
import { servicePages, servicePath } from '@/lib/services'

export const SITE_URL = 'https://www.yseercpa.sa'

export const SITE_NAME = {
  ar: 'يسير للاستشارات المهنية',
  en: 'Yseer Professional Consulting',
} as const

/**
 * Per-page SEO copy.
 * Titles stay under ~60 characters and descriptions under ~160 so search engines show them in full.
 * Arabic copy is written around the phrases people actually search for in Saudi Arabia
 * (محاسب قانوني، مراجع حسابات، مكتب محاسبة، زكاة وضريبة، بريدة، القصيم).
 */
export const SEO_PAGES = {
  home: {
    paths: { ar: '/', en: '/en' },
    label: { ar: 'الرئيسية', en: 'Home' },
    metadata: {
      ar: {
        title: 'محاسب قانوني في بريدة | مراجعة حسابات وزكاة وضريبة - يسير',
        description:
          'مكتب يسير للاستشارات المهنية في بريدة: مراجعة حسابات وقوائم مالية معتمدة، مسك دفاتر، الإقرار الزكوي وضريبة القيمة المضافة والفوترة الإلكترونية. اطلب عرض سعر.',
        keywords: [
          'محاسب قانوني بريدة', 'مكتب محاسب قانوني', 'مكتب محاسبة بريدة', 'مراجع حسابات القصيم', 'مكتب مراجعة حسابات', 'محاسب قانوني القصيم',
          'محاسب قانوني عنيزة', 'محاسب قانوني الرس', 'أفضل مكتب محاسبة في القصيم', 'مكتب محاسبة قريب مني',
          'قوائم مالية معتمدة', 'ميزانية معتمدة', 'تدقيق القوائم المالية', 'مسك دفاتر', 'محاسب خارجي', 'استشارات مالية',
          'الإقرار الزكوي', 'شهادة الزكاة', 'ضريبة القيمة المضافة', 'رفع الإقرار الضريبي', 'الفوترة الإلكترونية',
          'هيئة الزكاة والضريبة والجمارك', 'يسير للاستشارات المهنية', 'يسير محاسبون',
        ],
      },
      en: {
        title: 'Chartered Accountants & Auditors in Buraydah, KSA | Yseer',
        description:
          'Chartered accountants in Buraydah, Al Qassim: audit & certified financial statements, bookkeeping, Zakat, VAT and ZATCA e-invoicing. Request a quote.',
        keywords: [
          'accountant Buraydah', 'audit firm Al Qassim', 'chartered accountant Saudi Arabia', 'CPA Buraydah',
          'bookkeeping services Saudi Arabia', 'Zakat and tax advisory', 'VAT consultant KSA', 'ZATCA e-invoicing',
          'financial statement audit', 'Yseer Professional Consulting',
        ],
      },
    },
  },
  about: {
    paths: { ar: '/من-نحن', en: '/en/about' },
    label: { ar: 'عن يسير', en: 'About Yseer' },
    metadata: {
      ar: {
        title: 'من نحن | يسير محاسبون للاستشارات المهنية - بريدة القصيم',
        description:
          'تعرّف على يسير: مكتب محاسبين قانونيين ومستشارين في بريدة يعمل باستقلالية ونزاهة، ليبني مع المنشآت السعودية منظومات مالية أكثر كفاءة وشفافية وموثوقية.',
        keywords: ['عن يسير', 'مكتب محاسب قانوني في القصيم', 'رؤية يسير', 'قيم يسير', 'معايير المراجعة المهنية'],
      },
      en: {
        title: 'About Yseer | Professional Consulting in Saudi Arabia',
        description:
          'A team of accountants and advisors working with independence and integrity to build more efficient, transparent and reliable financial systems.',
        keywords: ['about Yseer', 'audit firm Saudi Arabia', 'professional standards', 'independent auditor KSA'],
      },
    },
  },
  services: {
    paths: { ar: '/خدماتنا', en: '/en/services' },
    label: { ar: 'خدماتنا', en: 'Our Services' },
    metadata: {
      ar: {
        title: 'خدمات محاسبية ومراجعة حسابات وزكاة وضريبة في بريدة | يسير',
        description:
          'خدمات يسير: تأسيس نظام محاسبي، مسك دفاتر، مراجعة وقوائم مالية معتمدة، الإقرار الزكوي وضريبة القيمة المضافة، التحليل المالي والحوكمة للمنشآت في القصيم والمملكة.',
        keywords: [
          'خدمات محاسبية', 'مراجعة وتدقيق', 'مسك دفاتر', 'تأسيس نظام محاسبي', 'تحليل مالي', 'إشراف محاسبي',
          'حوكمة الشركات', 'إقرارات الزكاة', 'إقرار ضريبة القيمة المضافة', 'اعتراض زكوي', 'قوائم مالية معتمدة',
          'محاسب خارجي', 'خدمات محاسبية للمؤسسات', 'مكتب خدمات محاسبية بريدة',
        ],
      },
      en: {
        title: 'Audit, Accounting, Zakat & Tax Services | Yseer',
        description:
          'From bookkeeping to audit, Zakat, tax and governance — integrated services that bring clarity to your numbers and confidence to your decisions.',
        keywords: ['accounting services KSA', 'audit and assurance', 'bookkeeping', 'Zakat filing', 'VAT returns', 'corporate governance'],
      },
    },
  },
  partners: {
    paths: { ar: '/شركاؤنا', en: '/en/partners' },
    label: { ar: 'شركاؤنا', en: 'Our Partners' },
    metadata: {
      ar: {
        title: 'شركاؤنا في النجاح | يسير للاستشارات المهنية',
        description:
          'نبني مع عملائنا شراكات طويلة الأمد قائمة على الثقة والوضوح والالتزام بأعلى المعايير المهنية، لنصنع معًا أثرًا ماليًا مستدامًا.',
        keywords: ['شركاء يسير', 'عملاء مكتب محاسبة', 'شراكات مهنية'],
      },
      en: {
        title: 'Our Partners | Yseer Professional Consulting',
        description:
          'We build long-term partnerships founded on trust, clarity and the highest professional standards — creating lasting financial impact together.',
        keywords: ['Yseer partners', 'accounting firm clients', 'professional partnerships'],
      },
    },
  },
  contact: {
    paths: { ar: '/تواصل-معنا', en: '/en/contact' },
    label: { ar: 'تواصل معنا', en: 'Contact Us' },
    metadata: {
      ar: {
        title: 'تواصل معنا | محاسب قانوني ومستشار مالي في بريدة',
        description:
          'تحدّث مع فريق يسير واحصل على استشارة أو عرض سعر يناسب منشأتك. هاتف 920031899 أو واتساب، من الأحد إلى الخميس 8 ص – 4 م.',
        keywords: ['تواصل مع محاسب', 'رقم محاسب قانوني بريدة', 'طلب عرض سعر محاسبة', 'استشارة مالية'],
      },
      en: {
        title: 'Contact Yseer | Accountant & Auditor in Buraydah',
        description:
          'Talk to the Yseer team for a consultation or a tailored quote. Call 920031899 or message us on WhatsApp, Sunday to Thursday, 8 AM – 4 PM.',
        keywords: ['contact accountant Buraydah', 'audit quote Saudi Arabia', 'financial consultation'],
      },
    },
  },
  careers: {
    paths: { ar: '/توظيف', en: '/en/careers' },
    label: { ar: 'التوظيف', en: 'Careers' },
    metadata: {
      ar: {
        title: 'وظائف محاسبة ومراجعة في بريدة | يسير',
        description:
          'انضم إلى فريق يسير وطوّر مسيرتك في المحاسبة والمراجعة والاستشارات، ضمن بيئة مهنية داعمة تقدّر الدقة وتصنع أثرًا حقيقيًا.',
        keywords: ['وظائف محاسبين بريدة', 'وظائف مراجعة حسابات', 'وظائف القصيم', 'توظيف محاسب'],
      },
      en: {
        title: 'Careers in Accounting & Audit | Yseer',
        description:
          'Join the Yseer team and grow your career in accounting, audit and advisory, in a supportive professional environment that values precision and real impact.',
        keywords: ['accounting jobs Saudi Arabia', 'auditor jobs Buraydah', 'careers Yseer'],
      },
    },
  },
} as const

/** Version of the social preview images in /public/og */
export const OG_IMAGE_VERSION = 2

export type SeoPageKey = keyof typeof SEO_PAGES
export type SiteLanguage = 'ar' | 'en'

export function getPageKeyFromSlug(slug: string, language: SiteLanguage): SeoPageKey | undefined {
  let decodedSlug = slug
  try {
    decodedSlug = decodeURIComponent(slug)
  } catch {}

  return (Object.keys(SEO_PAGES) as SeoPageKey[]).find((key) => SEO_PAGES[key].paths[language].split('/').filter(Boolean).at(-1) === decodedSlug)
}

export function localizedHref(href: string, language: SiteLanguage) {
  const hashIndex = href.indexOf('#')
  const pathname = hashIndex === -1 ? href : href.slice(0, hashIndex)
  const hash = hashIndex === -1 ? '' : href.slice(hashIndex)
  if (!pathname) return hash

  let decodedPathname = pathname
  try {
    decodedPathname = decodeURIComponent(pathname)
  } catch {}

  if (decodedPathname.length > 1 && decodedPathname.endsWith('/')) decodedPathname = decodedPathname.slice(0, -1)

  // Accept Arabic paths, internal English paths (/en/about) and the clean public English paths (/about)
  const route = (Object.keys(SEO_PAGES) as SeoPageKey[]).find((key) => {
    const paths = SEO_PAGES[key].paths
    return paths.ar === decodedPathname || paths.en === decodedPathname || publicPath(paths.en) === decodedPathname
  })

  if (!route) {
    // Service pages: /خدماتنا/<slug>, /services/<slug> or /en/services/<slug>
    const service = servicePages.find((item) =>
      [servicePath(item, 'ar'), servicePath(item, 'en'), publicPath(servicePath(item, 'en'))].includes(decodedPathname)
    )
    if (!service) return href
    return `${publicPath(servicePath(service, language))}${hash}`
  }
  const target = SEO_PAGES[route].paths[language]
  return `${language === 'en' ? publicPath(target) : target}${hash}`
}

/**
 * English inner pages are served without the /en prefix (middleware rewrites them internally).
 * The English home page keeps its own URL (/en) so search engines can index it separately from
 * the Arabic home page (/): two languages must never share one URL.
 */
export function publicPath(path: string) {
  if (path === '/en') return '/en'
  return path.startsWith('/en/') ? path.slice(3) : path
}

/** Absolute public URL of a path (English paths lose their /en prefix, except the English home). */
export function absoluteUrl(path: string) {
  return new URL(publicPath(path), SITE_URL).toString()
}

/** hreflang alternates for a pair of Arabic / English paths. */
export function languageAlternates(paths: { ar: string; en: string }) {
  return {
    'ar-SA': absoluteUrl(paths.ar),
    ar: absoluteUrl(paths.ar),
    en: absoluteUrl(paths.en),
    'x-default': absoluteUrl(paths.ar),
  }
}

export function metadataForPage(page: SeoPageKey, language: SiteLanguage): Metadata {
  const entry = SEO_PAGES[page]
  const { title, description, keywords } = entry.metadata[language]
  return buildMetadata({
    paths: entry.paths,
    language,
    title,
    description,
    keywords,
    ogImageKey: page,
    ogAlt: `${SITE_NAME[language]} — ${entry.label[language]}`,
  })
}

/** Shared metadata builder for every indexable page (main pages and service pages). */
export function buildMetadata({
  paths,
  language,
  title,
  description,
  keywords,
  ogImageKey,
  ogAlt,
}: {
  paths: { ar: string; en: string }
  language: SiteLanguage
  title: string
  description: string
  keywords: readonly string[]
  ogImageKey: SeoPageKey
  ogAlt: string
}): Metadata {
  const canonical = absoluteUrl(paths[language])
  // Bump OG_IMAGE_VERSION whenever the preview images change, so WhatsApp / Facebook / LinkedIn / X refetch them
  const ogImage = `/og/${ogImageKey}-${language}.jpg?v=${OG_IMAGE_VERSION}`

  return {
    // `absolute` so the layout's title template doesn't append the brand a second time
    title: { absolute: title },
    description,
    keywords: [...keywords],
    alternates: {
      canonical,
      languages: languageAlternates(paths),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME[language],
      locale: language === 'ar' ? 'ar_SA' : 'en_US',
      alternateLocale: language === 'ar' ? ['en_US'] : ['ar_SA'],
      type: 'website',
      images: [
        {
          url: ogImage,
          secureUrl: new URL(ogImage, SITE_URL).toString(),
          width: 1200,
          height: 630,
          alt: ogAlt,
          type: 'image/jpeg',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@yseercpa',
      title,
      description,
      images: [{ url: ogImage, alt: ogAlt }],
    },
  }
}
