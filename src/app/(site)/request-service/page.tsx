import { Check } from 'lucide-react'
import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import { STOCK } from '@/data/media'
import { QuoteForm } from '@/components/QuoteForm'
import { MakesStrip } from '@/components/Sections'
import { JsonLd, PageHero, breadcrumbLd } from '@/components/ui'
import { PHONE } from '@/data/site'

export const metadata: Metadata = pageMeta({ title: 'Book Truck or Trailer Repair', description: `Book heavy truck or trailer repair, PM or a mobile service visit in Thunder Bay. Broken down? Call ${PHONE}, 24/7.`, path: '/request-service' })

export default function RequestPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: 'Request Service', href: '/request-service' }])} />
      <PageHero eyebrow="Request service" title="Book a repair" intro="Tell us about the unit and the problem. We will confirm a time and give you a clear estimate before any work starts." image={STOCK.peteRed} crumbs={[{ name: 'Request Service' }]} />
      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_32rem]">
          <div>
            <h2 className="text-4xl font-black">What helps us most</h2>
            <ul className="mt-6 space-y-4 text-lg">
              {['Make, model, year and engine', 'Unit number and kilometres or hours', 'Fault codes and warning lights', 'What it is doing and when it started', 'Where it is parked and when it is free', 'Photos, if you can send them by email after'].map((t) => (<li key={t} className="flex gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-kg"><Check size={18} aria-hidden /></span>{t}</li>))}
            </ul>
          </div>
          <QuoteForm />
        </div>
      </section>
      <MakesStrip />
    </>
  )
}
