import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import Link from 'next/link'
import { Phone } from 'lucide-react'
import { CtaBand, MakesStrip, ServiceGrid, WhyUs } from '@/components/Sections'
import { FaqList, JsonLd, PageHero, breadcrumbLd } from '@/components/ui'
import { GENERAL_FAQS, PHONE, PHONE_HREF } from '@/data/site'
import { STOCK } from '@/data/media'

export const metadata: Metadata = pageMeta({ title: 'Heavy Duty Repair Services in Thunder Bay', description: `24/7 roadside, heavy truck and trailer repair, diesel engines, air brakes, electrical, DPF/DEF and fleet PM in Thunder Bay and the Northwest.`, path: '/services' })

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: 'Services', href: '/services' }])} />
      <PageHero eyebrow="Our services" title="Everything heavy-duty" intro="From a roadside air leak at midnight to a full engine job or a fleet PM program: licensed technicians for trucks and trailers." image={STOCK.peteBlack} crumbs={[{ name: 'Services' }]}>
        <a href={PHONE_HREF} className="btn btn-kg-dark px-6 py-4 text-lg"><Phone size={20} aria-hidden />24/7: {PHONE}</a>
        <Link href="/request-service" className="btn btn-ghost px-6 py-4 text-lg text-white">Request service</Link>
      </PageHero>
      <section className="py-16 sm:py-20"><div className="container-x"><ServiceGrid /></div></section>
      <MakesStrip />
      <WhyUs />
      <FaqList faqs={GENERAL_FAQS} />
      <CtaBand />
    </>
  )
}
