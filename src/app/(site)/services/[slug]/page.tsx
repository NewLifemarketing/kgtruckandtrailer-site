import { ArrowRight, Check, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { QuoteForm } from '@/components/QuoteForm'
import { CtaBand, EmergencyStrip, PhotoStrip, ProcessSteps, ServiceGrid } from '@/components/Sections'
import { serviceGallery, servicePhoto } from '@/data/photos'
import { FaqList, Icon, JsonLd, PageHero, SectionHead, breadcrumbLd } from '@/components/ui'
import { AREAS } from '@/data/areas'
import { POSTS } from '@/data/blog'
import { SERVICES, getService } from '@/data/services'
import { GENERAL_FAQS, PHONE, PHONE_E164, PHONE_HREF, SITE_URL } from '@/data/site'

export const dynamicParams = false
export const generateStaticParams = () => SERVICES.map((s) => ({ slug: s.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug)
  if (!s) return {}
  return pageMeta({ ownImage: true, title: s.title, description: s.description, path: `/services/${s.slug}` })
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug)
  if (!s) notFound()
  const posts = POSTS.filter((p) => p.related.includes(s.slug)).slice(0, 2)
  const ld = {
    '@context': 'https://schema.org', '@type': 'Service', name: s.h1, serviceType: s.name, description: s.description,
    provider: { '@id': `${SITE_URL}/#business` }, url: `${SITE_URL}/services/${s.slug}/`, image: `${SITE_URL}${servicePhoto(s.slug).src}`,
    areaServed: AREAS.map((a) => ({ '@type': 'City', name: `${a.name.replace(/ \(.*\)/, '')}, Ontario` })),
    ...(s.slug === '24-7-emergency-roadside' ? { hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' } } : {}),
    availableChannel: { '@type': 'ServiceChannel', servicePhone: { '@type': 'ContactPoint', telephone: PHONE_E164, contactType: 'customer service' }, serviceUrl: `${SITE_URL}/request-service/` },
    hasOfferCatalog: { '@type': 'OfferCatalog', name: `${s.name}: what's included`, itemListElement: s.includes.map((x) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: x } })) },
  }
  const emergency = s.slug === '24-7-emergency-roadside'
  return (
    <>
      <JsonLd data={[ld, breadcrumbLd([{ name: 'Services', href: '/services' }, { name: s.name, href: `/services/${s.slug}` }])]} />
      <PageHero eyebrowH1 eyebrow={s.h1} title={s.name} intro={s.lead} image={servicePhoto(s.slug)} crumbs={[{ name: 'Services', href: '/services' }, { name: s.name }]}>
        <a href={PHONE_HREF} className={`btn ${emergency ? 'btn-kg-dark' : 'btn-kg'} px-6 py-4 text-lg`}><Phone size={20} aria-hidden />{emergency ? `24/7: ${PHONE}` : `Call ${PHONE}`}</a>
        <Link href="/request-service" className="btn btn-ghost px-6 py-4 text-lg text-white">Request service</Link>
      </PageHero>
      {emergency && <EmergencyStrip />}

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_25rem]">
          <div>
            <div className="prose-hd max-w-none text-lg">{s.intro.map((p) => (<p key={p}>{p}</p>))}</div>

            <div className="mt-10 rounded-md border border-line bg-white p-6 sm:p-8">
              <h2 className="flex items-center gap-3 text-3xl font-extrabold sm:text-4xl"><span className="flex h-12 w-12 items-center justify-center rounded bg-ink text-kg"><Icon name={s.icon} size={24} /></span>What&rsquo;s included</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">{s.includes.map((x) => (<li key={x} className="flex gap-3"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-kg"><Check size={16} aria-hidden /></span><span className="font-medium">{x}</span></li>))}</ul>
            </div>

            <h2 className="mt-14 text-4xl font-extrabold">Signs you need us</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">{s.signs.map((x) => (<li key={x.title} className="rounded-md border-l-4 border-kg-dark bg-white p-5 shadow-sm ring-1 ring-line"><h3 className="font-display text-2xl font-extrabold uppercase">{x.title}</h3><p className="mt-1 text-muted">{x.text}</p></li>))}</ul>

            <h2 className="mt-14 text-4xl font-extrabold">On the job</h2>
            <PhotoStrip photos={serviceGallery(s.slug)} className="mt-6" />

            <div className="mt-14"><ProcessSteps steps={s.steps} /></div>

            <div className="on-dark band-ink grid-lines mt-14 rounded-md p-6 sm:p-8">
              <h2 className="text-3xl font-extrabold">{s.name} across Northwestern Ontario</h2>
              <p className="mt-2 text-white/75">Based in Thunder Bay. Shop, mobile and roadside service in:</p>
              <ul className="mt-5 flex flex-wrap gap-2">{AREAS.map((a) => (<li key={a.slug}><Link href={`/service-areas/${a.slug}`} className="inline-block rounded border border-white/15 px-3 py-1.5 text-sm font-semibold text-white/85 hover:border-kg hover:text-kg">{a.name}</Link></li>))}</ul>
            </div>

            {posts.length > 0 && (
              <div className="mt-14">
                <h2 className="text-3xl font-extrabold">Related reading</h2>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">{posts.map((p) => (<li key={p.slug}><Link href={`/blog/${p.slug}`} className="group block h-full rounded-md border border-line bg-white p-5 hover:border-ink"><span className="text-xs font-bold uppercase tracking-widest text-kg-dark">{p.category}</span><h3 className="mt-1 font-display text-xl font-extrabold leading-tight group-hover:text-kg-dark">{p.title}</h3><span className="mt-3 inline-flex items-center gap-1 text-sm font-bold">Read <ArrowRight size={14} aria-hidden /></span></Link></li>))}</ul>
              </div>
            )}
          </div>
          <aside className="lg:sticky lg:top-32 lg:self-start"><QuoteForm /></aside>
        </div>
      </section>

      <FaqList faqs={[...s.faqs, ...GENERAL_FAQS.slice(0, 3)]} title={`${s.name} questions`} />

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <SectionHead eyebrow="More services" title="One call for the whole rig" />
          <div className="mt-10"><ServiceGrid exclude={s.slug} /></div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
