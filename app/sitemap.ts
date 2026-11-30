import type { MetadataRoute } from 'next'
import { SEO_PAGES, SITE_URL, type SeoPageKey } from '@/lib/seo'

// Bump when page content changes meaningfully (helps crawlers prioritise re-crawling).
const LAST_MODIFIED = new Date('2026-11-30')

const PAGE_IMAGES: Partial<Record<SeoPageKey, string[]>> = {
  home: ['/brand/hero-finance.jpg', '/brand/team-laptops.jpg'],
  about: ['/brand/meeting-women.jpg'],
  services: ['/brand/team-laptops.jpg'],
  partners: ['/brand/handshake-office.jpg'],
  careers: ['/brand/contract-signing.jpg', '/brand/team-office.jpg'],
  contact: ['/brand/office-lounge.jpg'],
}

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(SEO_PAGES) as SeoPageKey[]).flatMap((page) => {
    const paths = SEO_PAGES[page].paths
    const languages = {
      'ar-SA': new URL(paths.ar, SITE_URL).toString(),
      en: new URL(paths.en, SITE_URL).toString(),
      'x-default': new URL(paths.ar, SITE_URL).toString(),
    }

    return (['ar', 'en'] as const).map((language) => ({
      url: new URL(paths[language], SITE_URL).toString(),
      lastModified: LAST_MODIFIED,
      changeFrequency: page === 'home' ? ('weekly' as const) : ('monthly' as const),
      priority: page === 'home' ? 1 : page === 'services' || page === 'contact' ? 0.9 : 0.7,
      alternates: { languages },
      images: [`/og/${page}-${language}.jpg`, ...(PAGE_IMAGES[page] ?? [])].map((src) => new URL(src, SITE_URL).toString()),
    }))
  })
}
