import { Check, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import { STOCK } from '@/data/media'
import { QuoteForm } from '@/components/QuoteForm'
import { CtaBand, MakesStrip, ProcessSteps } from '@/components/Sections'
import { FaqList, JsonLd, PageHero, SectionHead, breadcrumbLd } from '@/components/ui'
import { PHONE, PHONE_HREF, type Faq } from '@/data/site'

export const metadata: Metadata = pageMeta({ title: 'Fleet Maintenance Accounts in Thunder Bay', description: `Fleet accounts for carriers, owner-operators and truck fleets in Thunder Bay: scheduled PM, yard service, priority 24/7 dispatch and unit records.`, path: '/fleet-services' })

const PERKS = [
  ['Priority dispatch', 'Fleet units move to the front of the line for roadside and shop work.'],
  ['Scheduled PM', 'Intervals set per unit by kilometres or engine hours, booked around your loads.'],
  ['Yard service', 'We come to your yard, including evenings and weekends.'],
  ['One record per unit', 'Clear service history for inspections, warranty and resale.'],
  ['Simple billing', 'Monthly invoicing with purchase orders and unit numbers.'],
  ['One contact', 'A direct line to the people who know your trucks.'],
]
const FAQS: Faq[] = [
  { q: 'How many units do I need for a fleet account?', a: 'There is no minimum. Owner-operators with one truck and carriers with dozens of units both use our fleet program.' },
  { q: 'Do you service out-of-town carriers?', a: 'Yes. We set up accounts for carriers whose trucks regularly run Highway 11 and 17 so breakdowns are handled and billed smoothly.' },
  { q: 'Can you work with our maintenance software?', a: 'We provide work orders with unit numbers, kilometres or hours and parts used, so they are easy to enter into your system. Ask us about your setup.' },
]

export default function FleetPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: 'Fleet Accounts', href: '/fleet-services' }])} />
      <PageHero eyebrow="Fleet accounts" title="Keep the whole fleet earning" intro="Scheduled maintenance, yard service and priority 24/7 dispatch for trucking companies, owner-operators and contractors' truck fleets." image={STOCK.cascadiaRed} crumbs={[{ name: 'Fleet Accounts' }]}>
        <a href={PHONE_HREF} className="btn btn-kg px-6 py-4 text-lg"><Phone size={20} aria-hidden />{PHONE}</a>
      </PageHero>
      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_25rem]">
          <div>
            <SectionHead eyebrow="What you get" title="Less downtime. Fewer surprises." />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">{PERKS.map(([t, d]) => (<li key={t} className="rounded-md border border-line bg-white p-5"><Check className="text-kg-dark" aria-hidden /><h3 className="mt-2 font-display text-2xl font-extrabold uppercase">{t}</h3><p className="mt-1 text-muted">{d}</p></li>))}</ul>
            <div className="mt-14"><ProcessSteps title="Getting set up" steps={[{ title: 'Call or send the form', text: 'Tell us how many units, what kind and where they run.' }, { title: 'Unit list', text: 'We record make, model, engine, kilometres or hours for each unit.' }, { title: 'Schedule', text: 'We build PM intervals and book the first visits.' }, { title: 'Priority service', text: 'Your units get priority dispatch from day one.' }]} /></div>
          </div>
          <aside className="lg:sticky lg:top-32 lg:self-start"><QuoteForm title="Set up a fleet account" /></aside>
        </div>
      </section>
      <MakesStrip />
      <FaqList faqs={FAQS} title="Fleet questions" />
      <CtaBand />
    </>
  )
}
