import { ArrowRight, Building2, Check, HardHat, MapPinned, Phone, Siren, Truck, Warehouse } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { STOCK } from '@/data/media'
import { postPhoto } from '@/data/photos'
import { AreaMapSection, CtaBand, MakesStrip, ServiceGrid, StatsBar, WhyUs } from '@/components/Sections'
import { FaqList, SectionHead } from '@/components/ui'
import { POSTS } from '@/data/blog'
import { GENERAL_FAQS, HOURS, PHONE, PHONE_HREF, TECH_COUNT } from '@/data/site'

export const metadata = { alternates: { canonical: '/' } }

const WAYS = [
  { Icon: Siren, title: 'Roadside', text: 'Broke down on Highway 11, 17 or 61? A licensed tech rolls to you, any hour.', href: '/services/24-7-emergency-roadside', tag: '24/7', photo: STOCK.wreckerNight },
  { Icon: MapPinned, title: 'Mobile', text: 'Service trucks for your yard, job site, camp or the side of the road.', href: '/services/mobile-field-service', tag: 'On site', photo: STOCK.northGravel },
  { Icon: Warehouse, title: 'Shop', text: 'Bigger jobs, diagnostics and scheduled maintenance at 2100 Mountdale Ave.', href: '/services/heavy-truck-repair', tag: 'Thunder Bay', photo: STOCK.kenworthBlue },
]

const WHO = [
  { Icon: Truck, title: 'Owner-operators', text: 'Keep your truck earning. Honest advice, fair pricing and PM that fits your loads.' },
  { Icon: Building2, title: 'Fleets & carriers', text: 'Priority dispatch, yard service and records for every unit. Long-haul carriers welcome.' },
  { Icon: HardHat, title: 'Logging, mining & construction', text: 'Logging trucks, dump trucks and supply trucks serviced where they work.' },
]

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="on-dark band-ink relative isolate overflow-hidden">
        <Image src={STOCK.hwy17Snow.src} alt="" fill priority sizes="100vw" className="-z-20 object-cover" style={{ objectPosition: 'center 60%' }} />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(11,14,18,.93)_0%,rgba(11,14,18,.6)_45%,rgba(11,14,18,.3)_100%)]" />
        <div className="grid-lines absolute inset-0 -z-10" />
        <div className="container-x grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_25rem] lg:items-center lg:py-24">
          <div>
            {/* Keyword H1 styled as the small green pill; the big headline below is a <p> that looks the same as before. */}
            <h1 className="inline-flex items-center gap-2 rounded-full border border-kg-dark/50 bg-kg-dark/10 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-kg-dark" style={{ fontFamily: 'inherit', letterSpacing: '0.1em', lineHeight: '20px' }}>
              <span className="pulse-dot h-2.5 w-2.5 shrink-0 rounded-full bg-kg-dark text-kg-dark" />24/7 Truck Repair in Thunder Bay
            </h1>
            <p className="font-display mt-6 text-6xl font-black uppercase leading-[0.98] sm:text-7xl lg:text-[6.4rem]">
              Broke down?<br /><span className="text-kg">We roll 24/7.</span>
            </p>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-white/80">
              Truck and trailer repair in Thunder Bay, plus 24/7 emergency roadside for transport trucks on Highways 11 and 17 and the winter roads of Northwestern Ontario. {TECH_COUNT} licensed heavy-duty technicians. One call.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={PHONE_HREF} className="btn btn-kg-dark px-7 py-4 text-xl"><Phone size={22} aria-hidden />Call {PHONE}</a>
              <Link href="/request-service" className="btn btn-ghost px-7 py-4 text-xl text-white">Book a repair <ArrowRight size={20} aria-hidden /></Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-white/85">
              {['Licensed technicians', 'Trucks & trailers', 'Highway 11 & 17 roadside', 'All makes'].map((t) => (<li key={t} className="flex items-center gap-2 font-semibold"><Check size={18} className="text-kg" aria-hidden />{t}</li>))}
            </ul>
          </div>

          <aside className="clip-corner relative bg-white text-ink shadow-2xl" aria-label="Emergency dispatch">
            <div className="hazard-thin" aria-hidden />
            <div className="p-6">
              <p className="flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-[.2em] text-kg-dark"><Siren size={16} aria-hidden />Emergency dispatch</p>
              <a href={PHONE_HREF} className="mt-2 block font-display text-5xl font-black leading-none hover:text-kg-dark">{PHONE}</a>
              <p className="mt-3 text-sm text-muted">Have this ready when you call. It gets the right parts on the truck the first time:</p>
              <ol className="mt-4 space-y-2.5">
                {['Highway, direction and km marker', 'Truck make, model and year', 'Warning lights and fault codes', 'What happened: noise, smoke, air, power'].map((t, i) => (
                  <li key={t} className="flex gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-ink font-display font-black text-kg">{i + 1}</span><span className="font-semibold">{t}</span></li>
                ))}
              </ol>
              <dl className="mt-5 divide-y divide-line border-t border-line text-sm">
                {HOURS.map(([k, v]) => (<div key={k} className="flex justify-between gap-4 py-2"><dt className="font-bold">{k}</dt><dd className="text-right text-muted">{v}</dd></div>))}
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <StatsBar />

      {/* SERVICES */}
      <section className="bg-paper py-16 sm:py-24" aria-labelledby="svc-h">
        <div className="container-x">
          <div id="svc-h" className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHead eyebrow="Truck repair in Thunder Bay" title="Heavy-duty repair, start to finish" intro="Highway tractors, trailers and vocational trucks, on the highway or the winter roads. Diagnosed with dealer-level software and repaired by licensed technicians." />
            <Link href="/services" className="btn btn-ink shrink-0">All services <ArrowRight size={18} aria-hidden /></Link>
          </div>
          <div className="mt-12"><ServiceGrid /></div>
        </div>
      </section>

      <MakesStrip />

      {/* THREE WAYS */}
      <section className="on-dark band-steel relative isolate py-16 sm:py-24" aria-labelledby="ways-h">
        <div className="diamond-plate absolute inset-0 -z-10 opacity-40" />
        <div className="container-x">
          <div id="ways-h"><SectionHead dark center eyebrow="Wherever it broke" title="Roadside. Mobile. Shop." intro="Your truck does not always break down next to a shop. So we built the business to get to it." /></div>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {WAYS.map(({ Icon: I, title, text, href, tag, photo }) => (
              <li key={title}>
                <Link href={href} className="group relative isolate flex h-full min-h-[24rem] flex-col justify-end overflow-hidden rounded-md border border-white/10 bg-ink p-7 transition hover:border-kg">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(min-width:768px) 33vw, 100vw" className="-z-20 object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/85 to-ink/20" />
                  <span className="absolute right-5 top-5 rounded bg-kg px-2 py-0.5 font-display text-xs font-black uppercase tracking-widest text-ink">{tag}</span>
                  <I size={44} className="text-kg" aria-hidden />
                  <h3 className="mt-5 font-display text-4xl font-black uppercase">{title}</h3>
                  <p className="mt-2 text-white/85">{text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-display font-bold uppercase tracking-wide text-kg">Learn more <ArrowRight size={18} className="transition group-hover:translate-x-1" aria-hidden /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <WhyUs />

      <section className="on-dark relative isolate overflow-hidden text-white" aria-labelledby="tb-h">
        <Image src={STOCK.grainElevators.src} alt={STOCK.grainElevators.alt} fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(11,14,18,.93),rgba(11,14,18,.65)_55%,rgba(11,14,18,.2))]" />
        <div className="container-x py-20 sm:py-28">
          <p className="eyebrow">Proudly Thunder Bay</p>
          <h2 id="tb-h" className="mt-2 max-w-3xl text-5xl font-black sm:text-6xl">Local shop. Northern roads. Our home.</h2>
          <p className="mt-4 max-w-xl text-lg text-white/85">From the grain elevators and the port to the Sleeping Giant and Kakabeka Falls, this is where we live and work. Our shop is at 2100 Mountdale Ave, and our trucks cover the whole Northwest.</p>
          <Link href="/service-areas/thunder-bay" className="btn btn-kg mt-8">Thunder Bay service <ArrowRight size={18} aria-hidden /></Link>
        </div>
      </section>

      <AreaMapSection />

      {/* WHO WE WORK FOR */}
      <section className="bg-paper py-16 sm:py-24" aria-labelledby="who-h">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <div id="who-h"><SectionHead eyebrow="Who we work for" title="From one truck to a whole fleet" intro="Whether you run one truck, a yard full of trailers or a fleet of haul and supply trucks, you get the same licensed technicians and the same straight answers." /></div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/fleet-services" className="btn btn-kg">Set up a fleet account</Link>
              <Link href="/about" className="btn btn-ghost">About us</Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-3">
              {[STOCK.cascadiaRed, STOCK.grainTrailer, STOCK.peteRed].map((g) => (<div key={g.src} className="relative aspect-square overflow-hidden rounded-md"><Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 16vw, 33vw" className="object-cover" /></div>))}
            </div>
          </div>
          <ul className="space-y-4">
            {WHO.map(({ Icon: I, title, text }) => (
              <li key={title} className="flex gap-5 rounded-md border border-line bg-white p-6 shadow-sm">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded bg-ink text-kg"><I size={28} aria-hidden /></span>
                <div><h3 className="font-display text-2xl font-extrabold uppercase">{title}</h3><p className="mt-1 text-muted">{text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* BLOG */}
      <section className="band-concrete py-16 sm:py-24" aria-labelledby="blog-h">
        <div className="container-x">
          <div id="blog-h" className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHead eyebrow="From the shop" title="Tips for drivers & owners" />
            <Link href="/blog" className="btn btn-ink shrink-0">All articles <ArrowRight size={18} aria-hidden /></Link>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {POSTS.slice(0, 3).map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-md border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative h-44 overflow-hidden bg-ink">
                    <Image src={postPhoto(p.slug).src} alt={postPhoto(p.slug).alt} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                    <span className="absolute bottom-3 left-3 rounded bg-kg px-2 py-0.5 font-display text-xs font-black uppercase tracking-widest text-ink">{p.category}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-2xl font-extrabold leading-tight group-hover:text-kg-dark">{p.title}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted">{p.description}</p>
                    <p className="mt-4 text-xs font-bold uppercase tracking-widest text-muted">{p.readMins} min read</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqList faqs={GENERAL_FAQS} />
      <CtaBand />
    </>
  )
}
