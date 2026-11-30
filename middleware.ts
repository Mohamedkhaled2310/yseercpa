import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { SEO_PAGES } from './lib/seo'

const LANG_COOKIE = 'yseer-lang'

const COOKIE_OPTIONS = { path: '/', maxAge: 31536000, sameSite: 'lax' } as const

// Inner pages have a different URL per language, so the URL itself decides the language:
// Arabic slugs (/من-نحن) always serve Arabic, English slugs (/about) always serve English.
// Only "/" is shared and falls back to the cookie / Accept-Language.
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

function detectLanguage(request: NextRequest): 'ar' | 'en' {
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

  // Redirect legacy /en or /en/... URLs to clean URLs without /en
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const cleanPath = pathname === '/en' ? '/' : pathname.slice(3)
    const url = request.nextUrl.clone()
    url.pathname = cleanPath
    const response = NextResponse.redirect(url)
    response.cookies.set(LANG_COOKIE, 'en', COOKIE_OPTIONS)
    return response
  }

  const pathLang = languageFromPath(pathname)
  const lang = pathLang ?? detectLanguage(request)

  let response: NextResponse
  if (lang === 'en') {
    const url = request.nextUrl.clone()
    url.pathname = pathname === '/' ? '/en' : `/en${pathname}`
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
