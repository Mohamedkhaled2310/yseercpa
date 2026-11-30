import type { Metadata } from 'next'
import HomePage from '@/components/home-page'
import { jsonLd, pageGraph } from '@/lib/schema'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage('home', 'en')

export default function EnglishHomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(pageGraph('home', 'en'))} />
      <HomePage />
    </>
  )
}
