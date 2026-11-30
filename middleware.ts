import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const LANG_COOKIE = 'yseer-lang'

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
    response.cookies.set(LANG_COOKIE, 'en', { path: '/', maxAge: 31536000, sameSite: 'lax' })
    return response
  }

  const lang = detectLanguage(request)
  if (lang === 'en') {
    const url = request.nextUrl.clone()
    url.pathname = pathname === '/' ? '/en' : `/en${pathname}`
    return NextResponse.rewrite(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|manifest.webmanifest|robots.txt|sitemap.xml).*)'],
}
