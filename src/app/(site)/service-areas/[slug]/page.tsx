import { ArrowRight, Check, MapPin, Phone, Siren } from 'lucide-react'
import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { QuoteForm } from '@/components/QuoteForm'
import { RegionMap } from '@/components/RegionMap'
import { CtaBand, MakesStrip } from '@/components/Sections'
import { FaqList, Icon, JsonLd, PageHero, SectionHead, breadcrumbLd } from '@/components/ui'
import { ALL_AREAS, AREAS, CORRIDORS, KIND_LABEL, getArea, type Area } from '@/data/areas'
import { SERVICES } from '@/data/services'
import { areaPhoto } from '@/data/photos'
import { GENERAL_FAQS, PHONE, PHONE_HREF, SITE_URL, TECH_COUNT, type Faq } from '@/data/site'

export const dynamicParams = false
export const generateStaticParams = () => ALL_AREAS.map((a) => ({ slug: a.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArea((await params).slug)
  if (!a) return {}
  const corridor = a.kind === 'corridor'
  const home = a.kind === 'home'
  const town = a.name.replace(/ \(.*\)/, '')
  const desc = corridor
      ? `24/7 roadside repair for transport trucks on ${a.name} and nearby winter roads. Licensed heavy-duty mechanics with mobile service trucks. Call ${PHONE}.`
      : home
        ? `Truck and heavy-duty mechanic in Thunder Bay: truck and trailer repair at 2100 Mountdale Ave, plus 24/7 roadside on highways and winter roads. Call ${PHONE}.`
        : `Truck repair in ${town}, Ontario: a heavy-duty mechanic for trucks and trailers, plus 24/7 roadside on ${a.highway} and winter roads. Call ${PHONE}.`
  return pageMeta({
    ownImage: true,
    title: corridor ? `${a.name} Truck Roadside, 24/7` : home ? 'Truck & Heavy Duty Mechanic in Thunder Bay' : `Truck Repair & Mechanic in ${town}, ON`,
    description: desc.length > 160 ? desc.replace(` Call ${PHONE}.`, '') : desc,
    path: `/service-areas/${a.slug}`,
  })
}

const dist = (a: Area, b: Area) => Math.hypot((a.lat - b.lat) * 1.5, a.lon - b.lon)

const TB_PARTS = ['Port Arthur', 'Fort William', 'Intercity', 'Current River', 'Westfort', 'Northwood', 'County Park', 'Mountdale', 'Thunder Bay Expressway', 'Harbour Expressway', 'Port & waterfront', 'North side industrial parks']

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArea((await params).slug)
  if (!a) notFound()
  const corridor = a.kind === 'corridor'
  const home = a.kind === 'home'
  const place = corridor ? `on ${a.name}` : `in ${a.name}`
  const faqs: Faq[] = corridor
    ? [
        { q: `Do you cover breakdowns ${place} at night?`, a: `Yes. Our emergency line is answered 24 hours a day, 7 days a week for breakdowns ${place}, including holidays. Call ${PHONE}.` },
        { q: 'How do I tell you where I am?', a: 'Give us the direction you are travelling, the nearest kilometre marker or green distance sign, and the last town you passed. GPS coordinates from your phone or ELD are even better.' },
        { q: `Do you help trucks on snowy roads and winter roads off ${a.name}?`, a: `Yes. Our 24/7 truck roadside covers snowy roads ${place} and the winter roads that branch off it, as far as we can safely reach. Call with your location and road conditions.` },
        { q: 'Can you fix my truck at the roadside?', a: 'Most common highway failures can be repaired on the spot: air and brake problems, hoses, electrical faults, fuel gelling, sensors and derates. If the truck needs a shop, we will tell you straight and help arrange a tow.' },
        ...GENERAL_FAQS.slice(3, 5),
      ]
    : [
        { q: `Do you offer 24/7 roadside ${place}?`, a: `Yes. We answer our emergency line around the clock for trucks broken down ${place} and on ${a.highway}. ${home ? 'Inside the city we are usually our fastest.' : 'We give you an honest arrival time on the phone based on where you are.'}` },
        { q: `Do you cover winter roads near ${a.name}?`, a: `Yes. We do truck repair and 24/7 roadside for trucks on snowy roads and winter roads near ${a.name}, plus winter road prep before the season. Tell us where you are and what the road is like, and we will give you an honest arrival time.` },
        { q: `How far is ${a.name} from your shop?`, a: home ? 'Our shop is right here in Thunder Bay.' : `${a.name} is roughly ${a.km} km from our Thunder Bay base by highway. Travel time is quoted up front, and we can group planned visits to share travel costs.` },
        ...GENERAL_FAQS.slice(2, 4),
      ]
  const ld = {
    '@context': 'https://schema.org', '@type': 'Service', name: corridor ? `24/7 truck roadside ${place}` : `Truck repair and heavy-duty mechanic ${place}`,
    serviceType: corridor ? 'Emergency truck roadside repair' : 'Heavy-duty truck and trailer repair',
    provider: { '@id': `${SITE_URL}/#business` }, url: `${SITE_URL}/service-areas/${a.slug}/`, image: `${SITE_URL}${areaPhoto(a.slug).src}`,
    areaServed: corridor ? { '@type': 'Place', name: `${a.name}, Ontario` } : { '@type': 'City', name: `${a.name.replace(/ \(.*\)/, '')}, Ontario`, geo: { '@type': 'GeoCoordinates', latitude: a.lat, longitude: a.lon } },
    hasOfferCatalog: { '@type': 'OfferCatalog', name: `Services ${place}`, itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${SITE_URL}/services/${s.slug}/` } })) },
  }
  const nearby = AREAS.filter((x) => x.slug !== a.slug).sort((x, y) => dist(a, x) - dist(a, y)).slice(0, 8)
  const title = corridor ? `${a.name} roadside` : home ? 'Heavy-duty repair in Thunder Bay' : `Heavy-duty mechanic in ${a.name}`
  // Town pages: the keyword is the H1, shown as the small green line. Corridors keep the original eyebrow.
  const keywordH1 = home ? 'Truck & Heavy Duty Mechanic in Thunder Bay' : `Truck Repair & Mechanic in ${a.name}`

  return (
    <>
      <JsonLd data={[ld, breadcrumbLd([{ name: 'Service Areas', href: '/service-areas' }, { name: a.name, href: `/service-areas/${a.slug}` }])]} />
      <PageHero image={areaPhoto(a.slug)} eyebrowH1={!corridor} eyebrow={corridor ? `${KIND_LABEL[a.kind]} · ${a.region}` : keywordH1} title={title} intro={a.blurb} crumbs={[{ name: 'Service Areas', href: '/service-areas' }, { name: a.name }]}
        aside={<div className="hidden overflow-hidden rounded-md border border-white/10 shadow-2xl lg:block"><RegionMap highlight={a.slug} labels={false} className="block h-auto w-full" /><p className="bg-steel px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white/60">{corridor ? `${a.name}: ${a.region}` : home ? 'Our home base' : `${a.name} · ~${a.km} km from Thunder Bay`}</p></div>}>
        <a href={PHONE_HREF} className="btn btn-kg-dark px-6 py-4 text-lg"><Phone size={20} aria-hidden />24/7: {PHONE}</a>
        <Link href="/request-service" className="btn btn-ghost px-6 py-4 text-lg text-white">Request service</Link>
      </PageHero>

      <section className="band-kg" aria-label="At a glance">
        <ul className="container-x grid grid-cols-2 gap-y-4 py-5 text-center md:grid-cols-4 md:divide-x md:divide-ink/15">
          {(home ? [['Shop', 'Mobile & yard service'], ['11 · 17 · 61', 'Highways covered'], [`${TECH_COUNT}`, 'Licensed technicians'], ['24/7', 'Emergency line']] : [[corridor ? a.highway : `~${a.km} km`, corridor ? 'Corridor' : 'From Thunder Bay'], [corridor ? a.region.split(' to ')[0] : a.highway, corridor ? 'West end' : 'Highway'], [corridor ? a.region.split(' to ')[1] : a.region, corridor ? 'East end' : 'Region'], ['24/7', 'Emergency line']]).map(([v, l]) => (
            <li key={l}><p className="font-display text-2xl font-black uppercase leading-tight sm:text-3xl">{v}</p><p className="text-xs font-bold uppercase tracking-wider">{l}</p></li>
          ))}
        </ul>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_25rem]">
          <div>
            <div className="prose-hd text-lg">
              <h2>{corridor ? `24/7 roadside ${place}` : `Truck & trailer repair ${place}`}</h2>
              {a.local.map((p) => (<p key={p}>{p}</p>))}
              <p>{corridor ? `Snowy roads and winter roads off ${a.name} are part of our 24/7 roadside area.` : `Running the winter roads out of ${home ? 'Thunder Bay' : a.name}?`} We help with winter road prep, cold starts, frozen air brakes and DEF, and 24/7 roadside when snowy roads or winter roads stop a truck.</p>
              <p>Every repair is done by a licensed heavy-duty technician. You get an honest arrival time, a clear estimate before work starts, and notes on anything that should be looked at soon.</p>
            </div>

            {home && (
              <div className="mt-10 rounded-md border border-line bg-white p-6 sm:p-8">
                <h2 className="text-3xl font-extrabold">Anywhere in the city</h2>
                <p className="mt-2 text-muted">Shop work, yard visits and roadside calls across Thunder Bay, including:</p>
                <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">{TB_PARTS.map((t) => (<li key={t} className="flex items-center gap-2 font-semibold"><MapPin size={16} className="shrink-0 text-kg-dark" aria-hidden />{t}</li>))}</ul>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {[['Siren', 'Roadside', 'Highways, expressways and city streets, 24/7.'], ['MapPinned', 'Mobile', 'Your yard, site or shop. After hours available.'], ['Wrench', 'Shop', 'Bigger repairs, diagnostics and PM in Thunder Bay.']].map(([i, t, d]) => (
                    <div key={t} className="rounded bg-concrete p-4"><Icon name={i} className="text-kg-dark" /><p className="mt-2 font-display text-xl font-extrabold uppercase">{t}</p><p className="text-sm text-muted">{d}</p></div>
                  ))}
                </div>
              </div>
            )}

            <h2 className="mt-14 text-4xl font-extrabold">Services {place}</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className="group flex h-full gap-4 rounded-md border border-line bg-white p-4 hover:border-ink">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-ink text-kg"><Icon name={s.icon} size={22} /></span>
                  <span><span className="block font-display text-xl font-extrabold uppercase leading-tight group-hover:text-kg-dark">{s.name}</span><span className="block text-sm text-muted">{s.short}</span></span>
                </Link></li>
              ))}
            </ul>

            <div className="on-dark band-ink relative mt-14 overflow-hidden rounded-md p-6 sm:p-8">
              <div className="hazard absolute inset-y-0 left-0 w-2" aria-hidden />
              <h2 className="flex items-center gap-3 text-3xl font-extrabold"><Siren className="text-kg-dark" aria-hidden />Broken down {place}?</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {['Get as far off the travelled lane as is safe', 'Four-ways on, triangles out, hi-vis vest on', `Note ${corridor || !home ? 'your kilometre marker and direction' : 'the street, cross street or yard address'}`, 'Call us with the make, model and any fault codes'].map((t) => (<li key={t} className="flex gap-2 text-white/85"><Check size={20} className="mt-0.5 shrink-0 text-kg" aria-hidden />{t}</li>))}
              </ul>
              <a href={PHONE_HREF} className="btn btn-kg-dark mt-6"><Phone size={18} aria-hidden />Call {PHONE}</a>
            </div>

            <div className="mt-14 overflow-hidden rounded-md border border-line">
              <iframe title={`Map of ${a.name}`} src={`https://www.google.com/maps?q=${encodeURIComponent(corridor ? 'Thunder Bay, Ontario' : `${a.name.replace(/ \(.*\)/, '').replace(' & Murillo', '').replace(' & Pigeon River', '')}, Ontario`)}&z=${corridor ? 6 : home ? 11 : 10}&output=embed`} className="h-80 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
          <aside className="lg:sticky lg:top-32 lg:self-start"><QuoteForm /></aside>
        </div>
      </section>

      <section className="band-concrete py-16" aria-labelledby="near-h">
        <div className="container-x">
          <div id="near-h"><SectionHead eyebrow="Also serving" title={corridor ? 'Towns along the way' : `Near ${a.name}`} /></div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {nearby.map((x) => (<li key={x.slug}><Link href={`/service-areas/${x.slug}`} className="group flex items-center justify-between rounded-md border border-line bg-white p-4 hover:border-ink"><span><span className="block font-display text-xl font-extrabold uppercase">{x.name}</span><span className="text-sm text-muted">{x.kind === 'home' ? 'Home base' : `~${x.km} km · ${x.highway}`}</span></span><ArrowRight size={18} className="text-kg-dark transition group-hover:translate-x-1" aria-hidden /></Link></li>))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            {CORRIDORS.filter((c) => c.slug !== a.slug).map((c) => (<Link key={c.slug} href={`/service-areas/${c.slug}`} className="btn btn-ink py-2.5 text-sm">{c.name} roadside</Link>))}
            <Link href="/service-areas" className="btn btn-ghost py-2.5 text-sm">All service areas</Link>
          </div>
        </div>
      </section>

      <MakesStrip />
      <FaqList faqs={faqs} title={corridor ? `${a.name}: roadside FAQ` : `${a.name}: FAQ`} />
      <CtaBand title={corridor ? `Stuck ${place}?` : `Down ${place}?`} />
    </>
  )
}
