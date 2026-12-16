import { BadgeCheck, Check, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import { STOCK } from '@/data/media'
import Link from 'next/link'
import { AreaMapSection, CtaBand, MakesStrip, StatsBar, WhyUs } from '@/components/Sections'
import { FaqList, JsonLd, PageHero, SectionHead, breadcrumbLd } from '@/components/ui'
import { BRAND, GENERAL_FAQS, PHONE, PHONE_HREF, TECH_COUNT } from '@/data/site'

export const metadata: Metadata = pageMeta({ title: 'About Us | Licensed Heavy Duty Mechanics, Thunder Bay', description: `${TECH_COUNT} licensed heavy-duty technicians in Thunder Bay. 24/7 truck roadside plus truck and trailer repair across Northwestern Ontario.`, path: '/about' })

const VALUES = [
  ['Answer the phone', 'Every time, at any hour. A breakdown is never a voicemail.'],
  ['Tell the truth', 'Honest arrival times, honest diagnoses and a clear price before work starts.'],
  ['Fix it once', 'Find the cause, not just the symptom, so you are not back next week.'],
  ['Respect the schedule', 'Your truck is how you get paid. We work to get it moving.'],
]

// DRAFT: story, founding year and team details to be filled in with the client.
export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: 'About', href: '/about' }])} />
      <PageHero eyebrow="About us" title="Built for northern iron" intro={`A Thunder Bay heavy-duty shop with ${TECH_COUNT} licensed technicians, a 24/7 emergency line and service trucks that cover the whole Northwest.`} image={STOCK.tbSkyline} crumbs={[{ name: 'About' }]}>
        <a href={PHONE_HREF} className="btn btn-kg px-6 py-4 text-lg"><Phone size={20} aria-hidden />{PHONE}</a>
      </PageHero>
      <StatsBar />
      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Our story" title="Why we do this" />
            <div className="prose-hd mt-6 text-lg">
              <p>Northwestern Ontario is a big place with long highways, hard winters and a lot of trucks working a long way from town. When a truck goes down out here, the nearest help can be hours away. We started {BRAND} to be the call that actually gets answered and the technician who actually shows up.</p>
              <p>Today our team of {TECH_COUNT} licensed heavy-duty technicians repairs highway tractors, trailers, vocational, logging and mining trucks, in our Thunder Bay shop, in customers&rsquo; yards and job sites, and at the side of Highway 11 and 17 at any hour.</p>
              <p>We are local. We drive the same highways, deal with the same minus 40 mornings and know what it costs when a load is late. That is why we keep our promises simple: answer the phone, tell the truth and fix it right.</p>
            </div>
          </div>
          <div id="team" className="on-dark band-ink grid-lines rounded-md p-8">
            <p className="eyebrow">The team</p>
            <h2 className="mt-2 text-5xl font-black">{TECH_COUNT} licensed technicians</h2>
            <p className="mt-4 text-white/75">Our technicians hold provincial heavy-duty trade licences and work on trucks and trailers every day. Team photos and bios coming soon.</p>
            <ul className="mt-6 space-y-3">
              {['Licensed truck & coach technicians', 'Dealer-level diagnostic software', 'Fully equipped mobile service trucks', 'Welding and fabrication on site'].map((t) => (<li key={t} className="flex gap-3"><BadgeCheck className="shrink-0 text-kg" aria-hidden />{t}</li>))}
            </ul>
            <Link href="/careers" className="btn btn-kg mt-8">Join the team</Link>
          </div>
        </div>
      </section>
      <section className="band-concrete py-16 sm:py-20">
        <div className="container-x">
          <SectionHead eyebrow="How we work" title="Four rules we run on" center />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{VALUES.map(([t, d]) => (<li key={t} className="rounded-md border border-line bg-white p-6"><Check className="text-kg-dark" aria-hidden /><h3 className="mt-3 font-display text-2xl font-extrabold uppercase">{t}</h3><p className="mt-1 text-muted">{d}</p></li>))}</ul>
        </div>
      </section>
      <WhyUs dark />
      <MakesStrip />
      <AreaMapSection />
      <FaqList faqs={GENERAL_FAQS} />
      <CtaBand />
    </>
  )
}
