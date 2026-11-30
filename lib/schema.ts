/**
 * Schema.org structured data (JSON-LD) for search engines and AI answer engines.
 * Everything here is server-side only and built from the same content the UI renders,
 * so the facts that crawlers read always match the facts that visitors see.
 */
import { faqItems, serviceItems } from '@/lib/content'
import { SEO_PAGES, SITE_URL, type SeoPageKey, type SiteLanguage } from '@/lib/seo'

/** Business facts — the single source of truth for NAP (name / address / phone) consistency. */
export const BUSINESS = {
  nameAr: 'يسير للاستشارات المهنية',
  nameEn: 'Yseer Professional Consulting',
  legalNameAr: 'شركة يسير محاسبون للاستشارات المهنية',
  sloganAr: 'يسير.. ييسّرها من أولها',
  sloganEn: 'Making it easy from the start',
  email: 'info@yseercpa.sa',
  phone: '+966920031899',
  mobile: '+966537177706',
  cityAr: 'بريدة',
  cityEn: 'Buraydah',
  regionAr: 'القصيم',
  regionEn: 'Al Qassim',
  country: 'SA',
  logo: `${SITE_URL}/brand/yseer-logo-square.png`,
  image: `${SITE_URL}/og/home-ar.jpg`,
  sameAs: [
    'https://www.linkedin.com/company/yseer-cpa/',
    'https://www.instagram.com/yseercpa',
    'https://x.com/yseercpa',
  ],
} as const

const ORG_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`

const abs = (path: string) => new URL(path, SITE_URL).toString()

/** Organization + local business + website. Rendered once per page via the layout. */
export function organizationGraph(language: SiteLanguage) {
  const ar = language === 'ar'
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['AccountingService', 'ProfessionalService', 'Organization'],
        '@id': ORG_ID,
        name: ar ? BUSINESS.nameAr : BUSINESS.nameEn,
        alternateName: [ar ? BUSINESS.nameEn : BUSINESS.nameAr, 'Yseer CPA', 'يسير محاسبون'],
        legalName: BUSINESS.legalNameAr,
        slogan: ar ? BUSINESS.sloganAr : BUSINESS.sloganEn,
        description: ar
          ? 'مكتب محاسبة ومراجعة واستشارات مهنية في بريدة بمنطقة القصيم، يقدّم خدمات المراجعة والتدقيق، ومسك الدفاتر، والاستشارات المالية والزكوية والضريبية، والحوكمة للمنشآت في المملكة العربية السعودية.'
          : 'Accounting, audit and professional advisory firm in Buraydah, Al Qassim, providing audit and assurance, bookkeeping, financial, Zakat and tax advisory, and governance services to businesses across Saudi Arabia.',
        url: abs(ar ? '/' : '/en'),
        logo: { '@type': 'ImageObject', url: BUSINESS.logo, width: 512, height: 512 },
        image: BUSINESS.image,
        email: BUSINESS.email,
        telephone: BUSINESS.phone,
        address: {
          '@type': 'PostalAddress',
          addressLocality: ar ? BUSINESS.cityAr : BUSINESS.cityEn,
          addressRegion: ar ? BUSINESS.regionAr : BUSINESS.regionEn,
          addressCountry: BUSINESS.country,
        },
        areaServed: [
          { '@type': 'City', name: ar ? 'بريدة' : 'Buraydah' },
          { '@type': 'AdministrativeArea', name: ar ? 'منطقة القصيم' : 'Al Qassim Region' },
          { '@type': 'Country', name: ar ? 'المملكة العربية السعودية' : 'Saudi Arabia' },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
            opens: '08:00',
            closes: '16:00',
          },
        ],
        currenciesAccepted: 'SAR',
        knowsLanguage: ['ar', 'en'],
        knowsAbout: [
          'Audit and assurance', 'Statutory audit', 'Bookkeeping', 'Accounting', 'Financial advisory',
          'Zakat', 'VAT', 'ZATCA compliance', 'E-invoicing (Fatoorah)', 'IFRS', 'Corporate governance', 'Financial analysis',
          'المراجعة والتدقيق', 'مسك الدفاتر', 'الزكاة والضريبة', 'ضريبة القيمة المضافة', 'الفوترة الإلكترونية', 'الحوكمة',
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: BUSINESS.phone,
            email: BUSINESS.email,
            contactType: 'customer service',
            areaServed: 'SA',
            availableLanguage: ['Arabic', 'English'],
          },
          {
            '@type': 'ContactPoint',
            telephone: BUSINESS.mobile,
            contactType: 'sales',
            areaServed: 'SA',
            availableLanguage: ['Arabic', 'English'],
          },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: ar ? 'خدمات يسير' : 'Yseer services',
          itemListElement: serviceItems.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: ar ? service.title : service.titleEn,
              description: ar ? service.description : service.descriptionEn,
              provider: { '@id': ORG_ID },
              areaServed: { '@type': 'Country', name: ar ? 'المملكة العربية السعودية' : 'Saudi Arabia' },
            },
          })),
        },
        sameAs: BUSINESS.sameAs,
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: abs('/'),
        name: ar ? BUSINESS.nameAr : BUSINESS.nameEn,
        alternateName: ar ? BUSINESS.nameEn : BUSINESS.nameAr,
        inLanguage: ar ? 'ar-SA' : 'en',
        publisher: { '@id': ORG_ID },
      },
    ],
  }
}

/** WebPage + BreadcrumbList for one page. */
export function pageGraph(page: SeoPageKey, language: SiteLanguage) {
  const entry = SEO_PAGES[page]
  const url = abs(entry.paths[language])
  const home = SEO_PAGES.home
  const meta = entry.metadata[language]
  const pageType = page === 'about' ? 'AboutPage' : page === 'contact' ? 'ContactPage' : 'WebPage'

  const graph: Record<string, unknown>[] = [
    {
      '@type': pageType,
      '@id': `${url}#webpage`,
      url,
      name: meta.title,
      description: meta.description,
      inLanguage: language === 'ar' ? 'ar-SA' : 'en',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORG_ID },
      primaryImageOfPage: { '@type': 'ImageObject', url: abs(`/og/${page}-${language}.jpg`), width: 1200, height: 630 },
    },
  ]

  if (page !== 'home') {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: language === 'ar' ? 'الرئيسية' : 'Home', item: abs(home.paths[language]) },
        { '@type': 'ListItem', position: 2, name: entry.label[language], item: url },
      ],
    })
  }

  // The FAQ block is rendered on the home page and on the services page.
  if (page === 'home' || page === 'services') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      inLanguage: language === 'ar' ? 'ar-SA' : 'en',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: language === 'ar' ? item.qAr : item.qEn,
        acceptedAnswer: { '@type': 'Answer', text: language === 'ar' ? item.aAr : item.aEn },
      })),
    })
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}

/** Safe JSON for a <script type="application/ld+json"> tag. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') }
}
