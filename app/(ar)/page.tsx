import type { Metadata } from 'next'
import HomePage from '@/components/home-page'
import { jsonLd, pageGraph } from '@/lib/schema'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage('home', 'ar')

export default function ArabicHomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(pageGraph('home', 'ar'))} />
      <HomePage />
    </>
  )
}
