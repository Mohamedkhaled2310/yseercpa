import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Alexandria } from 'next/font/google'
import Script from 'next/script'
import type { ReactNode } from 'react'
import { LanguageProvider } from '@/components/language-provider'
import { FloatingChat, SiteFooter, SiteHeader } from '@/components/site'
import { jsonLd, organizationGraph } from '@/lib/schema'
import { SITE_NAME, SITE_URL, type SiteLanguage } from '@/lib/seo'

// Brand typeface per the Yseer brand guideline: Alexandria for both Arabic and English.
// `adjustFontFallback` keeps layout stable while the web font loads (better CLS).
const brandFont = Alexandria({
  subsets: ['arabic', 'latin'],
  display: 'swap',
  variable: '--font-arabic',
  adjustFontFallback: true,
})

/** Metadata shared by both language trees. Pages override title/description/OG per page. */
export function baseMetadata(language: SiteLanguage): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: SITE_NAME[language], template: `%s | ${SITE_NAME[language]}` },
    applicationName: SITE_NAME[language],
    authors: [{ name: SITE_NAME[language], url: SITE_URL }],
    creator: SITE_NAME[language],
    publisher: SITE_NAME[language],
    category: 'Accounting & Audit',
    formatDetection: { telephone: true, email: true, address: false },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    },
    // Search Console / Bing Webmaster verification: set these env vars in the hosting dashboard.
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
      other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
        ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
        : undefined,
    },
    // Local SEO signals (Buraydah, Al Qassim — ISO 3166-2 code SA-05)
    other: {
      'geo.region': 'SA-05',
      'geo.placename': language === 'ar' ? 'بريدة، القصيم' : 'Buraydah, Al Qassim',
      'content-language': language === 'ar' ? 'ar-SA' : 'en',
    },
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#023632' },
    { media: '(prefers-color-scheme: dark)', color: '#031412' },
  ],
}

// Apply the saved / system theme before first paint so dark mode never flashes.
const themeInitScript = `(function(){try{var s=localStorage.getItem('yseer-theme');var t=s||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var d=document.documentElement;d.dataset.theme=t;if(t==='dark')d.classList.add('dark');}catch(e){}})();`

export function RootShell({ language, children }: { language: SiteLanguage; children: ReactNode }) {
  return (
    <html lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <body className={`${brandFont.variable} antialiased`}>
        <Script id="yseer-theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(organizationGraph(language))} />
        <LanguageProvider initialLanguage={language}>
          <SiteHeader />
          <div className="site-content-wrapper">{children}</div>
          <FloatingChat />
          <SiteFooter />
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </LanguageProvider>
      </body>
    </html>
  )
}
