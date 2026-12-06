import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { SEO_PAGES } from './lib/seo'

const LANG_COOKIE = 'yseer-lang'

const COOKIE_OPTIONS = { path: '/', maxAge: 31536000, sameSite: 'lax' } as const

// Every page has its own URL per language, so the URL itself decides the language:
// Arabic slugs (/من-نحن, /خدماتنا/مسك-الدفاتر) always serve Arabic, English slugs (/about,
// /services/bookkeeping) always serve English. The English home lives at /en and the Arabic home at /.
// Visitors who prefer English and land on "/" are sent to /en; crawlers always get the Arabic page.
const ARABIC_PATHS = new Set<string>()
const ENGLISH_PATHS = new Set<string>()
for (const { paths } of Object.values(SEO_PAGES)) {
  if (paths.ar !== '/') ARABIC_PATHS.add(paths.ar)
  if (paths.en !== '/en') ENGLISH_PATHS.add(paths.en.slice(3))
}

function languageFromPath(pathname: string): 'ar' | 'en' | null {
  let decoded = pathname
  try {
    decoded = decodeURIComponent(pathname)
  } catch {}
  if (decoded.length > 1 && decoded.endsWith('/')) decoded = decoded.slice(0, -1)
  if (ARABIC_PATHS.has(decoded)) return 'ar'
  if (ENGLISH_PATHS.has(decoded)) return 'en'
  // Nested pages (service pages) take the language of their parent section
  const parent = decoded.slice(0, decoded.indexOf('/', 1))
  if (parent && ARABIC_PATHS.has(parent)) return 'ar'
  if (parent && ENGLISH_PATHS.has(parent)) return 'en'
  return null
}

// True for anything that isn't a top-level page load: client-router RSC fetches and prefetches.
// Next strips its own RSC headers before middleware runs, so rely on standard fetch metadata.
function isRouterRequest(request: NextRequest): boolean {
  const { headers } = request
  if (request.nextUrl.searchParams.has('_rsc') || headers.has('rsc') || headers.has('next-router-prefetch')) return true
  if (/prefetch/i.test(headers.get('purpose') ?? '') || /prefetch/i.test(headers.get('sec-purpose') ?? '')) return true
  const dest = headers.get('sec-fetch-dest')
  if (dest) return dest !== 'document'
  return !(headers.get('accept') ?? '').includes('text/html')
}

const BOT_UA = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|whatsapp|telegram|linkedin|twitter|embedly|preview|-user|chatgpt|claude|perplexity|anthropic|openai|google-extended|googleother|duckassist|cohere|mistral|amazonbot|youbot/i

function detectLanguage(request: NextRequest): 'ar' | 'en' {
  // Search engines and link-preview bots must always see the canonical Arabic home on "/"
  if (BOT_UA.test(request.headers.get('user-agent') ?? '')) return 'ar'

  const cookieLang = request.cookies.get(LANG_COOKIE)?.value
  if (cookieLang === 'ar' || cookieLang === 'en') {
    return cookieLang
  }

  const acceptLang = request.headers.get('accept-language')?.toLowerCase() ?? ''
  if (!acceptLang) return 'ar'

  const parts = acceptLang.split(',').map((part) => part.trim().split(';')[0])
  for (const lang of parts) {
    if (lang.startsWith('ar')) return 'ar'
    if (lang.startsWith('en')) return 'en'
  }

  return 'ar'
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Skip Next.js internals, API routes, and static assets
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/brand') ||
    pathname.startsWith('/og') ||
    /\.[^/]+$/.test(pathname)
  ) {
    return NextResponse.next()
  }

  // The English home page has its own indexable URL
  if (pathname === '/en' || pathname === '/en/') {
    if (pathname === '/en/') {
      const url = request.nextUrl.clone()
      url.pathname = '/en'
      return NextResponse.redirect(url, 308)
    }
    const response = NextResponse.next()
    if (!isRouterRequest(request) && request.cookies.get(LANG_COOKIE)?.value !== 'en') {
      response.cookies.set(LANG_COOKIE, 'en', COOKIE_OPTIONS)
    }
    return response
  }

  // Redirect legacy /en/... URLs to clean URLs without /en (permanent, so search engines move the ranking)
  if (pathname.startsWith('/en/')) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(3)
    const response = NextResponse.redirect(url, 308)
    response.cookies.set(LANG_COOKIE, 'en', COOKIE_OPTIONS)
    return response
  }

  // "/" is the Arabic home. English visitors (cookie / browser language) go to /en.
  if (pathname === '/') {
    if (!isRouterRequest(request) && detectLanguage(request) === 'en') {
      const url = request.nextUrl.clone()
      url.pathname = '/en'
      return NextResponse.redirect(url, 307)
    }
    return NextResponse.next()
  }

  const pathLang = languageFromPath(pathname)
  const lang = pathLang ?? detectLanguage(request)

  let response: NextResponse
  if (lang === 'en') {
    const url = request.nextUrl.clone()
    url.pathname = `/en${pathname}`
    response = NextResponse.rewrite(url)
  } else {
    response = NextResponse.next()
  }

  // Keep the cookie in sync with the page being viewed so "/" opens in the same language.
  // Only real page loads count: background RSC fetches/prefetches of nav links must not flip it.
  if (pathLang && !isRouterRequest(request) && request.cookies.get(LANG_COOKIE)?.value !== pathLang) {
    response.cookies.set(LANG_COOKIE, pathLang, COOKIE_OPTIONS)
  }
  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|manifest.webmanifest|robots.txt|sitemap.xml).*)'],
}
