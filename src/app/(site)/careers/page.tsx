import { Mail, Wrench } from 'lucide-react'
import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import { STOCK } from '@/data/media'
import { CtaBand } from '@/components/Sections'
import { JsonLd, PageHero, SectionHead, breadcrumbLd } from '@/components/ui'
import { BRAND, EMAILS } from '@/data/site'

export const metadata: Metadata = pageMeta({ title: 'Heavy Duty Technician Jobs in Thunder Bay', description: `Licensed heavy-duty technicians, 310T truck and coach techs and apprentices: build your career with ${BRAND} in Thunder Bay, Ontario.`, path: '/careers' })

const ROLES = [
  ['Licensed Truck & Coach Technician (310T)', 'Diagnostics and repair on highway tractors, trailers and vocational trucks.'],
  ['Apprentices', 'Registered apprentices who want to learn on real northern iron.'],
]

export default function CareersPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: 'Careers', href: '/careers' }])} />
      <PageHero eyebrow="Careers" title="Turn wrenches with us" intro="Good work, real variety and a team that backs you up. We are always glad to hear from licensed technicians and apprentices in Thunder Bay." image={STOCK.kenworthBlue} crumbs={[{ name: 'Careers' }]} />
      <section className="py-16 sm:py-20">
        <div className="container-x">
          <SectionHead eyebrow="Who we are looking for" title="Open to applications" />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">{ROLES.map(([t, d]) => (<li key={t} className="rounded-md border border-line bg-white p-6"><Wrench className="text-kg-dark" aria-hidden /><h3 className="mt-3 font-display text-2xl font-extrabold uppercase leading-tight">{t}</h3><p className="mt-2 text-muted">{d}</p></li>))}</ul>
          <div className="on-dark band-ink mt-10 flex flex-col items-start justify-between gap-4 rounded-md p-8 sm:flex-row sm:items-center">
            <div><h2 className="text-4xl font-black">Send us your resume</h2><p className="mt-1 text-white/75">Include your licences, experience and the kind of work you like best.</p></div>
            <div className="flex w-full flex-col gap-3 sm:w-auto">{EMAILS.map((e) => (<a key={e} href={`mailto:${e}?subject=${encodeURIComponent('Application: technician')}`} className="btn btn-kg max-sm:!px-2 max-sm:!text-[.95rem] max-sm:!tracking-normal"><Mail size={18} className="shrink-0" aria-hidden />{e}</a>))}</div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
