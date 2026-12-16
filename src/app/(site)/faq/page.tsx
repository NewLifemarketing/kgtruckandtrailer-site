import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import { STOCK } from '@/data/media'
import { CtaBand } from '@/components/Sections'
import { FaqList, JsonLd, PageHero, breadcrumbLd } from '@/components/ui'
import { SERVICES } from '@/data/services'
import { GENERAL_FAQS } from '@/data/site'

export const metadata: Metadata = pageMeta({ title: 'FAQ | Truck Roadside & Repair, Thunder Bay', description: `Answers on 24/7 roadside, service area, licensed technicians, makes we fix, mobile service, fleet accounts and emissions repair in Thunder Bay.`, path: '/faq' })

export default function FaqPage() {
  const byService = SERVICES.flatMap((s) => s.faqs.slice(0, 2))
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: 'FAQ', href: '/faq' }])} />
      <PageHero eyebrow="FAQ" title="Straight answers" intro="The questions drivers, owners and fleet managers ask us most." image={STOCK.hwy17Shore} crumbs={[{ name: 'FAQ' }]} />
      <FaqList faqs={[...GENERAL_FAQS, ...byService]} title="Your questions" />
      <CtaBand />
    </>
  )
}
