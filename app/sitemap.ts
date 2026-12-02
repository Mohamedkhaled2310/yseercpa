import type { MetadataRoute } from 'next'
import { absoluteUrl, languageAlternates, SEO_PAGES, type SeoPageKey } from '@/lib/seo'
import { servicePages, servicePath } from '@/lib/services'

// Bump when page content changes meaningfully (helps crawlers prioritise re-crawling).
const LAST_MODIFIED = new Date('2026-12-02')

const PARTNER_LOGOS = Array.from({ length: 20 }, (_, i) => `/partners/partner-${String(i + 1).padStart(2, '0')}.webp`)

/** Every image a page shows, so Google Images can index all of them. */
const PAGE_IMAGES: Record<SeoPageKey, string[]> = {
  home: ['/brand/hero-finance.webp', '/brand/team-laptops.webp', '/brand/yseer-logo-square.png', ...PARTNER_LOGOS],
  about: ['/brand/meeting-women.webp', '/brand/team-laptops.webp'],
  services: ['/brand/team-laptops.webp', ...servicePages.map((s) => s.image)],
  partners: ['/brand/handshake-office.webp', ...PARTNER_LOGOS],
  careers: ['/brand/contract-signing.webp', '/brand/team-office.webp', '/brand/meeting-women.webp', '/brand/consultant-desk.webp'],
  contact: ['/brand/office-lounge.webp'],
}

const PRIORITY: Record<SeoPageKey, number> = { home: 1, services: 0.9, contact: 0.8, about: 0.7, partners: 0.6, careers: 0.5 }

const unique = (list: string[]) => [...new Set(list)]

export default function sitemap(): MetadataRoute.Sitemap {
  const mainPages = (Object.keys(SEO_PAGES) as SeoPageKey[]).flatMap((page) => {
    const paths = SEO_PAGES[page].paths
    return (['ar', 'en'] as const).map((language) => ({
      url: absoluteUrl(paths[language]),
      lastModified: LAST_MODIFIED,
      changeFrequency: page === 'home' ? ('weekly' as const) : ('monthly' as const),
      priority: PRIORITY[page],
      alternates: { languages: languageAlternates(paths) },
      images: unique([`/og/${page}-${language}.jpg`, ...PAGE_IMAGES[page]]).map(absoluteUrl),
    }))
  })

  const serviceEntries = servicePages.flatMap((service) => {
    const paths = { ar: servicePath(service, 'ar'), en: servicePath(service, 'en') }
    return (['ar', 'en'] as const).map((language) => ({
      url: absoluteUrl(paths[language]),
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
      alternates: { languages: languageAlternates(paths) },
      images: [absoluteUrl(service.image)],
    }))
  })

  return [...mainPages, ...serviceEntries]
}
