import { ArrowRight, BadgeCheck, Clock, MapPinned, Phone, ShieldCheck, Siren, Wrench } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { STOCK } from '@/data/media'
import { servicePhoto } from '@/data/photos'
import { RegionMap } from '@/components/RegionMap'
import { Icon, SectionHead } from '@/components/ui'
import { AREAS, CORRIDORS } from '@/data/areas'
import { SERVICES } from '@/data/services'
import { PHONE, PHONE_HREF, STATS, TECH_COUNT } from '@/data/site'

export function CtaBand({ title = 'Truck down? Trailer down?', text = 'One call gets a licensed heavy-duty technician working on it, day or night. Shop, yard, job site or highway.' }: { title?: string; text?: string }) {
  return (
    <section className="on-dark band-steel relative isolate overflow-hidden">
      <Image src={STOCK.truckDusk.src} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(11,14,18,.95),rgba(11,14,18,.75)_60%,rgba(11,14,18,.45))]" />
      <div className="container-x flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-center">
        <div>
          <p className="eyebrow">24/7 dispatch</p>
          <h2 className="mt-2 text-5xl font-extrabold sm:text-6xl">{title}</h2>
          <p className="mt-3 max-w-xl text-lg text-white/80">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={PHONE_HREF} className="btn btn-kg-dark px-7 py-4 text-xl"><Phone size={20} aria-hidden />{PHONE}</a>
          <Link href="/request-service" className="btn btn-ghost px-7 py-4 text-xl text-white">Request service <ArrowRight size={20} aria-hidden /></Link>
        </div>
      </div>
      <div className="hazard-thin" aria-hidden />
    </section>
  )
}

export function EmergencyStrip() {
  return (
    <section className="bg-kg-dark text-white" aria-label="Emergency roadside">
      <div className="container-x flex flex-col items-center justify-between gap-3 py-4 text-center sm:flex-row sm:text-left">
        <p className="flex items-center gap-3 font-display text-2xl font-extrabold uppercase tracking-wide"><Siren size={26} aria-hidden className="shrink-0" />Broken down right now? Do not fill out a form. Call.</p>
        <a href={PHONE_HREF} className="btn btn-ink shrink-0 px-6"><Phone size={18} aria-hidden />{PHONE}</a>
      </div>
    </section>
  )
}

export function StatsBar() {
  return (
    <section className="band-kg" aria-label="At a glance">
      <ul className="container-x grid grid-cols-2 gap-y-4 py-6 md:grid-cols-4 md:divide-x md:divide-ink/15">
        {STATS.map((s) => (<li key={s.label} className="text-center"><p className="font-display text-4xl font-black uppercase leading-none sm:text-5xl">{s.value}</p><p className="mt-1 text-sm font-bold uppercase tracking-wider">{s.label}</p></li>))}
      </ul>
    </section>
  )
}

const MAKES = ['Freightliner', 'Peterbilt', 'Kenworth', 'Volvo', 'Mack', 'International', 'Western Star', 'Cummins', 'Detroit', 'PACCAR', 'Caterpillar', 'Great Dane', 'Utility', 'Manac']
export function MakesStrip() {
  return (
    <section className="band-ink border-y border-white/10 py-6" aria-label="Makes we service">
      <div className="container-x flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-8">
        <p className="shrink-0 font-display text-sm font-bold uppercase tracking-[.25em] text-kg">All makes. All models.</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
          {MAKES.map((m) => (<li key={m} className="font-display text-lg font-bold uppercase tracking-wide text-white/55">{m}</li>))}
        </ul>
      </div>
    </section>
  )
}

const WHY = [
  { Icon: Clock, title: 'Answered 24/7', text: 'A real person picks up at 3 a.m. on a holiday. No voicemail, no call centre.' },
  { Icon: BadgeCheck, title: 'Licensed technicians', text: `${TECH_COUNT} licensed heavy-duty technicians, not general mechanics learning on your truck.` },
  { Icon: MapPinned, title: 'We come to you', text: 'Mobile service trucks for the highway, the winter roads or your yard.' },
  { Icon: Wrench, title: 'Tractors to trailers', text: 'Highway tractors, vocational trucks and trailers. One shop, one call.' },
  { Icon: ShieldCheck, title: 'Straight answers', text: 'Honest arrival times and a clear estimate before we start. No surprise invoices.' },
  { Icon: Siren, title: 'Built for the north', text: 'Minus 40, gelled fuel, frozen DEF, Highway 17 in a whiteout. This is home.' },
]
export function WhyUs({ dark = false }: { dark?: boolean }) {
  return (
    <section id="why" className={`${dark ? 'on-dark band-ink grid-lines' : 'bg-paper'} py-16 sm:py-24`} aria-labelledby="why-h">
      <div className="container-x">
        <div id="why-h"><SectionHead dark={dark} eyebrow="Why call us" title="Northern Ontario's heavy-duty call" intro="When a truck is down, you need three things: someone who answers, someone who shows up, and someone who fixes it right the first time." /></div>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map(({ Icon: I, title, text }, i) => (
            <li key={title} className={`relative p-7 ${dark ? 'bg-steel' : 'bg-white'}`}>
              <span className={`absolute right-5 top-4 font-display text-5xl font-black ${dark ? 'text-white/5' : 'text-ink/5'}`}>0{i + 1}</span>
              <span className="flex h-12 w-12 items-center justify-center rounded bg-kg text-ink"><I size={24} aria-hidden /></span>
              <h3 className="mt-4 font-display text-2xl font-extrabold uppercase">{title}</h3>
              <p className={`mt-1 ${dark ? 'text-white/70' : 'text-muted'}`}>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function ServiceGrid({ exclude }: { exclude?: string }) {
  const list = SERVICES.filter((s) => s.slug !== exclude)
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s, i) => (
        <li key={s.slug} className={i === 0 && !exclude ? 'sm:col-span-2' : ''}>
          <Link href={`/services/${s.slug}`} className={`group relative flex h-full flex-col overflow-hidden rounded-md border transition hover:-translate-y-1 hover:shadow-xl ${i === 0 && !exclude ? 'border-kg-dark bg-ink text-white' : 'border-line bg-white'}`}>
            <span className={`relative block overflow-hidden bg-ink ${i === 0 && !exclude ? 'h-56' : 'h-44'}`}>
              <Image src={servicePhoto(s.slug).src} alt={servicePhoto(s.slug).alt} fill sizes={i === 0 && !exclude ? '(min-width:1024px) 50vw, 100vw' : '(min-width:1024px) 25vw, 50vw'} className="object-cover transition duration-500 group-hover:scale-105" style={{ objectPosition: servicePhoto(s.slug).pos }} />
              <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className={`absolute bottom-3 left-4 flex h-12 w-12 items-center justify-center rounded ${i === 0 && !exclude ? 'bg-kg-dark text-white' : 'bg-kg text-ink'}`}><Icon name={s.icon} size={24} /></span>
              {i === 0 && !exclude && <span className="absolute right-3 top-3 rounded bg-kg-dark px-2 py-0.5 font-display text-xs font-black uppercase tracking-widest text-white">24/7</span>}
            </span>
            <span className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-2xl font-extrabold uppercase leading-tight">{s.name}</h3>
              <p className={`mt-2 flex-1 ${i === 0 && !exclude ? 'text-white/75' : 'text-muted'}`}>{s.short}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-display font-bold uppercase tracking-wide text-kg-dark">Learn more <ArrowRight size={18} className="transition group-hover:translate-x-1" aria-hidden /></span>
            </span>
            <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-kg transition group-hover:scale-x-100" aria-hidden />
          </Link>
        </li>
      ))}
      {!exclude && (
        <li>
          <Link href="/request-service" className="band-kg group flex h-full flex-col justify-between rounded-md p-6 transition hover:-translate-y-1 hover:shadow-xl">
            <span className="font-display text-sm font-black uppercase tracking-[.2em]">Not sure what it is?</span>
            <span className="mt-4 font-display text-3xl font-black uppercase leading-none">Tell us the symptom. We will find the fault.</span>
            <span className="mt-5 inline-flex items-center gap-2 font-display font-bold uppercase tracking-wide">Request service <ArrowRight size={18} className="transition group-hover:translate-x-1" aria-hidden /></span>
          </Link>
        </li>
      )}
    </ul>
  )
}

export function AreaMapSection({ title = 'Thunder Bay and the whole Northwest', intro = 'From the shop in Thunder Bay, our service trucks run the Trans-Canada east along Lake Superior, north through Greenstone and west to Atikokan, Ignace and Dryden.' }: { title?: string; intro?: string }) {
  return (
    <section className="on-dark band-ink py-16 sm:py-24" aria-labelledby="area-h">
      <div className="container-x">
        <div id="area-h" className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHead dark eyebrow="Service area" title={title} intro={intro} />
          <Link href="/service-areas" className="btn btn-kg shrink-0">All service areas <ArrowRight size={18} aria-hidden /></Link>
        </div>
        <div className="mt-10 overflow-hidden rounded-md border border-white/10 shadow-2xl"><RegionMap className="block h-auto w-full" /></div>
        <div className="mt-8 grid gap-6 md:grid-cols-[1fr_auto]">
          <ul className="flex flex-wrap gap-2">
            {AREAS.map((a) => (<li key={a.slug}><Link href={`/service-areas/${a.slug}`} className="inline-block rounded border border-white/15 px-3 py-1.5 text-sm font-semibold text-white/85 hover:border-kg hover:text-kg">{a.name}</Link></li>))}
          </ul>
          <ul className="flex flex-wrap gap-2 md:flex-col">
            {CORRIDORS.map((c) => (<li key={c.slug}><Link href={`/service-areas/${c.slug}`} className="btn btn-ghost w-full py-2.5 text-sm text-kg">{c.name} roadside</Link></li>))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function ProcessSteps({ steps, title = 'How it works', dark = false }: { steps: { title: string; text: string }[]; title?: string; dark?: boolean }) {
  return (
    <div>
      <h2 className="text-4xl font-extrabold">{title}</h2>
      <ol className="mt-6 grid gap-4 sm:grid-cols-2">
        {steps.map((x, i) => (
          <li key={x.title} className={`relative overflow-hidden rounded-md border p-5 ${dark ? 'border-white/10 bg-steel' : 'border-line bg-white'}`}>
            <span className="font-display text-6xl font-black leading-none text-kg">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-2 font-display text-xl font-extrabold uppercase">{x.title}</h3>
            <p className={dark ? 'text-white/70' : 'text-muted'}>{x.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function PhotoStrip({ photos, className = '' }: { photos: { src: string; alt: string; pos?: string }[]; className?: string }) {
  return (
    <ul className={`grid gap-3 sm:grid-cols-3 ${className}`}>
      {photos.map((g) => (
        <li key={g.src} className="relative aspect-[4/3] overflow-hidden rounded-md bg-ink">
          <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 22vw, (min-width:640px) 33vw, 100vw" className="object-cover transition duration-500 hover:scale-105" style={{ objectPosition: g.pos }} />
        </li>
      ))}
    </ul>
  )
}
