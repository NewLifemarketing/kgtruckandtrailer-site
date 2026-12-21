import { Clock, Mail, MapPin, Phone, Siren } from 'lucide-react'
import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import { STOCK } from '@/data/media'
import { QuoteForm } from '@/components/QuoteForm'
import { FaqList, JsonLd, PageHero, breadcrumbLd } from '@/components/ui'
import { ADDRESS, EMAILS, GENERAL_FAQS, HOURS, MAP_QUERY, PHONE, PHONE_HREF } from '@/data/site'

export const metadata: Metadata = pageMeta({ title: 'Contact Us | 24/7 Heavy Duty Repair, Thunder Bay', description: `Call ${PHONE} for 24/7 truck roadside, or book truck and trailer repair at 2100 Mountdale Ave, Thunder Bay, Ontario.`, path: '/contact' })

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: 'Contact', href: '/contact' }])} />
      <PageHero eyebrow="Contact" title="Talk to a technician" intro="For breakdowns, always call. For bookings, quotes and fleet accounts, call or send the form." image={STOCK.truckDusk} crumbs={[{ name: 'Contact' }]} />
      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_27rem]">
          <div className="space-y-5">
            <a href={PHONE_HREF} className="on-dark band-ink block overflow-hidden rounded-md">
              <div className="hazard-thin" aria-hidden />
              <div className="p-7"><p className="flex items-center gap-2 font-display text-sm font-black uppercase tracking-[.2em] text-kg-dark"><Siren size={16} aria-hidden />24/7 emergency roadside</p><p className="mt-1 font-display text-6xl font-black">{PHONE}</p><p className="mt-2 text-white/70">Answered by a person, day and night, 365 days a year.</p></div>
            </a>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-md border border-line bg-white p-6"><Mail className="text-kg-dark" aria-hidden /><p className="mt-2 font-display text-xl font-extrabold uppercase">Email</p>{EMAILS.map((e) => (<a key={e} href={`mailto:${e}`} className="block font-semibold hover:text-kg-dark">{e}</a>))}</div>
              <div className="rounded-md border border-line bg-white p-6"><MapPin className="text-kg-dark" aria-hidden /><p className="mt-2 font-display text-xl font-extrabold uppercase">Shop</p><p className="font-semibold">{ADDRESS}</p></div>
            </div>
            <div className="rounded-md border border-line bg-white p-6">
              <p className="flex items-center gap-2 font-display text-xl font-extrabold uppercase"><Clock className="text-kg-dark" aria-hidden />Hours</p>
              <dl className="mt-3 divide-y divide-line">{HOURS.map(([k, v]) => (<div key={k} className="flex justify-between gap-4 py-2"><dt className="font-bold">{k}</dt><dd className="text-muted">{v}</dd></div>))}</dl>
            </div>
            <div className="overflow-hidden rounded-md border border-line">
              <iframe title="Map of our Thunder Bay location" src={`https://www.google.com/maps?q=${MAP_QUERY}&z=14&output=embed`} className="h-80 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <a href={PHONE_HREF} className="btn btn-kg-dark w-full sm:hidden"><Phone size={18} aria-hidden />Call {PHONE}</a>
          </div>
          <div><QuoteForm /></div>
        </div>
      </section>
      <FaqList faqs={GENERAL_FAQS.slice(0, 5)} />
    </>
  )
}
