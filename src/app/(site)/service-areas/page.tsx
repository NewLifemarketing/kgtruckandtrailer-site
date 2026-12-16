import { ArrowRight, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import Link from 'next/link'
import { RegionMap } from '@/components/RegionMap'
import { CtaBand } from '@/components/Sections'
import { FaqList, JsonLd, PageHero, SectionHead, breadcrumbLd } from '@/components/ui'
import { AREAS, CORRIDORS, KIND_LABEL, type AreaKind } from '@/data/areas'
import { GENERAL_FAQS, PHONE, PHONE_HREF } from '@/data/site'
import Image from 'next/image'
import { STOCK } from '@/data/media'
import { areaPhoto } from '@/data/photos'

export const metadata: Metadata = pageMeta({ title: 'Service Areas | Thunder Bay & Northwestern Ontario', description: `Truck and trailer repair from Thunder Bay, plus 24/7 roadside on Hwy 11 and 17: Nipigon, Marathon, Geraldton, Atikokan, Dryden and more.`, path: '/service-areas' })

const GROUPS: { kind: AreaKind; title: string; text: string }[] = [
  { kind: 'nearby', title: 'Thunder Bay area', text: 'Shop, yard and roadside service, usually our fastest response outside the city.' },
  { kind: 'east', title: 'East & north', text: 'Highway 17 along Lake Superior and Highway 11 north through Greenstone.' },
  { kind: 'west', title: 'West', text: 'Highway 17 to Ignace and Dryden, Highway 11 to Atikokan and Fort Frances.' },
]

export default function AreasPage() {
  const home = AREAS.find((a) => a.kind === 'home')!
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: 'Service Areas', href: '/service-areas' }])} />
      <PageHero eyebrow="Service areas" title="Thunder Bay & Northwestern Ontario" intro="Our base is Thunder Bay. Our service trucks run the Trans-Canada east along Lake Superior, north through Greenstone, and west to Atikokan, Ignace, Dryden and Fort Frances." image={STOCK.nipigonBridge} crumbs={[{ name: 'Service Areas' }]}>
        <a href={PHONE_HREF} className="btn btn-kg-dark px-6 py-4 text-lg"><Phone size={20} aria-hidden />24/7: {PHONE}</a>
      </PageHero>

      <section className="on-dark band-ink py-12">
        <div className="container-x">
          <div className="overflow-hidden rounded-md border border-white/10 shadow-2xl"><RegionMap className="block h-auto w-full" /></div>
          <p className="mt-3 text-sm text-white/50">Schematic map. Rings show approximate distance from Thunder Bay. Tap a town for local details.</p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x space-y-14">
          <Link href={`/service-areas/${home.slug}`} className="on-dark band-ink group relative isolate block overflow-hidden rounded-md p-8 sm:p-12">
            <Image src={STOCK.tbSkyline.src} alt={STOCK.tbSkyline.alt} fill sizes="(min-width:1280px) 78rem, 100vw" className="-z-20 object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(11,14,18,.92),rgba(11,14,18,.5))]" />
            <p className="eyebrow">{KIND_LABEL.home}</p>
            <h2 className="mt-2 text-5xl font-black sm:text-6xl">{home.name}</h2>
            <p className="mt-3 max-w-2xl text-lg text-white/75">{home.blurb}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-display text-lg font-bold uppercase tracking-wide text-kg">Thunder Bay services <ArrowRight size={20} className="transition group-hover:translate-x-1" aria-hidden /></span>
          </Link>

          <div>
            <SectionHead eyebrow="24/7 roadside" title="Highway corridors" intro="Broken down between towns? These pages cover the long stretches in between." />
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {CORRIDORS.map((c) => (<li key={c.slug}><Link href={`/service-areas/${c.slug}`} className="group relative isolate flex h-full min-h-[18rem] flex-col justify-end overflow-hidden rounded-md border-2 border-ink p-6 text-white hover:-translate-y-1 hover:shadow-xl"><Image src={areaPhoto(c.slug).src} alt={areaPhoto(c.slug).alt} fill sizes="(min-width:768px) 50vw, 100vw" className="-z-20 object-cover" /><span className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/10" /><span className="font-display text-sm font-black uppercase tracking-[.2em] text-kg">{c.region}</span><span className="mt-1 font-display text-4xl font-black uppercase">{c.name}</span><span className="mt-2 text-white/85">{c.blurb}</span><span className="mt-4 inline-flex items-center gap-2 font-display font-bold uppercase text-kg">Corridor details <ArrowRight size={18} aria-hidden /></span></Link></li>))}
            </ul>
          </div>

          {GROUPS.map((g) => (
            <div key={g.kind}>
              <SectionHead eyebrow={`${AREAS.filter((a) => a.kind === g.kind).length} communities`} title={g.title} intro={g.text} />
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {AREAS.filter((a) => a.kind === g.kind).map((a) => (
                  <li key={a.slug}><Link href={`/service-areas/${a.slug}`} className="group flex h-full flex-col overflow-hidden rounded-md border border-line bg-white transition hover:-translate-y-1 hover:border-ink hover:shadow-lg">
                    <span className="relative block h-40 overflow-hidden bg-ink"><Image src={areaPhoto(a.slug).src} alt={areaPhoto(a.slug).alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" /></span>
                    <span className="flex flex-1 flex-col p-6">
                    <span className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-kg-dark"><span>{a.highway}</span><span className="text-muted">~{a.km} km</span></span>
                    <span className="mt-2 font-display text-3xl font-black uppercase leading-none">{a.name}</span>
                    <span className="mt-3 flex-1 text-sm text-muted">{a.blurb}</span>
                    <span className="mt-4 inline-flex items-center gap-2 font-display font-bold uppercase tracking-wide text-ink group-hover:text-kg-dark">Local details <ArrowRight size={16} aria-hidden /></span>
                    </span>
                  </Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <FaqList faqs={GENERAL_FAQS.slice(0, 5)} />
      <CtaBand />
    </>
  )
}
