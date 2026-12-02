import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ServicePageContent } from '@/components/service-page-content'
import { jsonLd, servicePageGraph } from '@/lib/schema'
import { buildMetadata, SITE_NAME } from '@/lib/seo'
import { getServiceBySlug, SERVICES_PARENT, servicePages, servicePath } from '@/lib/services'

const PARENT_SLUG = SERVICES_PARENT.ar.slice(1)

export const dynamicParams = false

export function generateStaticParams() {
  return servicePages.map((service) => ({ slug: PARENT_SLUG, service: service.slug.ar }))
}

function resolve(slug: string, serviceSlug: string) {
  let decoded = slug
  try {
    decoded = decodeURIComponent(slug)
  } catch {}
  return decoded === PARENT_SLUG ? getServiceBySlug(serviceSlug, 'ar') : undefined
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; service: string }> }): Promise<Metadata> {
  const { slug, service: serviceSlug } = await params
  const service = resolve(slug, serviceSlug)
  if (!service) return { title: 'الصفحة غير موجودة', robots: { index: false, follow: true } }
  return buildMetadata({
    paths: { ar: servicePath(service, 'ar'), en: servicePath(service, 'en') },
    language: 'ar',
    title: service.title.ar,
    description: service.description.ar,
    keywords: service.keywords.ar,
    ogImageKey: 'services',
    ogAlt: `${SITE_NAME.ar} — ${service.h1.ar}`,
  })
}

export default async function ArabicServicePage({ params }: { params: Promise<{ slug: string; service: string }> }) {
  const { slug, service: serviceSlug } = await params
  const service = resolve(slug, serviceSlug)
  if (!service) notFound()

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(servicePageGraph(service, 'ar'))} />
      <ServicePageContent number={service.number} />
    </>
  )
}
