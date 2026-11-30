import Link from 'next/link'
import type { SiteLanguage } from '@/lib/seo'

export function NotFoundView({ language }: { language: SiteLanguage }) {
  const ar = language === 'ar'
  return (
    <main className="not-found">
      <span className="eyebrow">
        <i /> 404
      </span>
      <h1>{ar ? 'الصفحة غير موجودة' : 'Page not found'}</h1>
      <p>{ar ? 'ربما تم نقل الصفحة أو أن الرابط غير صحيح.' : 'The page may have moved, or the link is incorrect.'}</p>
      <Link className="button button-primary" href={ar ? '/' : '/en'}>
        {ar ? 'العودة للرئيسية' : 'Back to home'}
      </Link>
    </main>
  )
}
