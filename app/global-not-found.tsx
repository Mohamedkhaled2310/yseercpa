import type { Metadata } from 'next'
import { baseMetadata, RootShell } from '@/components/root-shell'
import { NotFoundView } from '@/components/not-found-view'
import './globals.css'

export const metadata: Metadata = {
  ...baseMetadata('ar'),
  title: 'الصفحة غير موجودة | يسير للاستشارات المهنية',
  robots: { index: false, follow: true },
}

/** Rendered for any URL that matches no route (the app has two root layouts: ar + en). */
export default function GlobalNotFound() {
  return (
    <RootShell language="ar">
      <NotFoundView language="ar" />
    </RootShell>
  )
}
