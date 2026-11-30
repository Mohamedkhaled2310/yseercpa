import type { Metadata } from 'next'

export const SITE_URL = 'https://yseercpa.sa'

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
        title: 'يسير للاستشارات المهنية | محاسب قانوني ومراجعة في بريدة',
        description:
          'شريكك المهني في المراجعة والمحاسبة والاستشارات الزكوية والضريبية. نمنح منشأتك وضوحًا في الأرقام وثقة في كل قرار، بخبرة محلية في بريدة والقصيم.',
        keywords: [
          'محاسب قانوني بريدة', 'مكتب محاسبة بريدة', 'مراجع حسابات القصيم', 'مكتب مراجعة حسابات', 'محاسب قانوني القصيم',
          'تدقيق القوائم المالية', 'مسك دفاتر', 'استشارات مالية', 'استشارات زكوية وضريبية', 'ضريبة القيمة المضافة',
          'الفوترة الإلكترونية', 'هيئة الزكاة والضريبة والجمارك', 'إقرار ضريبي', 'يسير للاستشارات المهنية',
        ],
      },
      en: {
        title: 'Yseer | Chartered Accountants & Auditors in Buraydah, KSA',
        description:
          'Your trusted partner in audit, accounting, Zakat and tax advisory. We give Saudi businesses clarity in their numbers and confidence in every decision.',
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
        title: 'من نحن | يسير للاستشارات المهنية في بريدة',
        description:
          'فريق من المحاسبين والمستشارين يعمل باستقلالية ونزاهة، ليبني مع عملائه منظومات مالية أكثر كفاءة وشفافية وموثوقية.',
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
        title: 'خدمات المراجعة والمحاسبة والزكاة والضريبة | يسير',
        description:
          'من التأسيس المالي ومسك الدفاتر إلى المراجعة والزكاة والضريبة والحوكمة — خدمات متكاملة تمنح منشأتك وضوحًا في الأرقام وثقة في القرار.',
        keywords: [
          'خدمات محاسبية', 'مراجعة وتدقيق', 'مسك دفاتر', 'تأسيس نظام محاسبي', 'تحليل مالي', 'إشراف محاسبي',
          'حوكمة الشركات', 'إقرارات الزكاة', 'إقرار ضريبة القيمة المضافة', 'اعتراض زكوي',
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

  if (!route) return href
  const target = SEO_PAGES[route].paths[language]
  return `${language === 'en' ? publicPath(target) : target}${hash}`
}

/** English pages are served without the /en prefix (middleware rewrites them internally). */
export function publicPath(path: string) {
  if (path === '/en') return '/'
  return path.startsWith('/en/') ? path.slice(3) : path
}

export function metadataForPage(page: SeoPageKey, language: SiteLanguage): Metadata {
  const entry = SEO_PAGES[page]
  const canonical = new URL(entry.paths[language], SITE_URL).toString()
  const { title, description, keywords } = entry.metadata[language]
  // Bump OG_IMAGE_VERSION whenever the preview images change, so WhatsApp / Facebook / LinkedIn / X refetch them
  const ogImage = `/og/${page}-${language}.jpg?v=${OG_IMAGE_VERSION}`
  const ogAlt = `${SITE_NAME[language]} — ${entry.label[language]}`

  return {
    // `absolute` so the layout's title template doesn't append the brand a second time
    title: { absolute: title },
    description,
    keywords: [...keywords],
    alternates: {
      canonical,
      languages: {
        'ar-SA': new URL(entry.paths.ar, SITE_URL).toString(),
        en: new URL(entry.paths.en, SITE_URL).toString(),
        'x-default': new URL(entry.paths.ar, SITE_URL).toString(),
      },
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
