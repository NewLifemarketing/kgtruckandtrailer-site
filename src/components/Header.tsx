'use client'
import { ChevronDown, Menu, Phone, Siren, X } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Logo } from '@/components/Logo'
import { NAV_SERVICES, PHONE, PHONE_HREF, ROTATING_LINES } from '@/data/site'

const AREAS_NAV = [
  { href: '/service-areas/thunder-bay', label: 'Thunder Bay', note: 'Home base: shop, mobile & roadside' },
  { href: '/service-areas/highway-17-trans-canada', label: 'Highway 17 (Trans-Canada)', note: 'Marathon to Dryden roadside' },
  { href: '/service-areas/highway-11', label: 'Highway 11', note: 'Greenstone, Atikokan & Fort Frances' },
  { href: '/service-areas/nipigon', label: 'Nipigon & Red Rock', note: 'Where 11 and 17 split' },
  { href: '/service-areas/marathon', label: 'Marathon & the North Shore', note: 'Schreiber, Terrace Bay, Hemlo' },
]
const ABOUT = [
  { href: '/about', label: 'About Us', note: 'Licensed technicians, local shop' },
  { href: '/fleet-services', label: 'Fleet Accounts', note: 'Priority service for carriers' },
  { href: '/careers', label: 'Careers', note: 'Licensed techs and apprentices' },
  { href: '/faq', label: 'FAQ', note: 'Straight answers' },
  { href: '/contact', label: 'Contact', note: 'Call, email, find the shop' },
]

const navBtn = 'flex items-center gap-1 whitespace-nowrap rounded px-3 py-2 font-display text-[1.15rem] font-bold uppercase tracking-wide text-ink hover:bg-concrete'
const itemCls = 'block rounded px-3 py-2.5 hover:bg-concrete'

function RotatingLine() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % ROTATING_LINES.length), 4500)
    return () => clearInterval(t)
  }, [])
  return <p key={i} className="ticker hidden truncate text-center font-display text-[0.95rem] font-bold uppercase tracking-[.16em] text-kg lg:block" aria-live="off">{ROTATING_LINES[i]}</p>
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState<string | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onDoc = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setDrop(null) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setDrop(null); setOpen(false) } }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey) }
  }, [])

  const close = () => { setOpen(false); setDrop(null) }
  const group = (key: string, label: string, links: { href: string; label: string; note?: string }[], foot?: { href: string; label: string }, wide = false) => (
    <div className="relative" onMouseEnter={() => setDrop(key)} onMouseLeave={() => setDrop((d) => (d === key ? null : d))}>
      <button className={navBtn} aria-expanded={drop === key} aria-haspopup="true" onClick={() => setDrop(drop === key ? null : key)}>
        {label}<ChevronDown size={16} aria-hidden className={`transition ${drop === key ? 'rotate-180' : ''}`} />
      </button>
      {drop === key && (
        <div className={`absolute left-0 top-full z-50 pt-2 ${wide ? 'w-[34rem]' : 'w-80'}`}>
          <div className="rounded-md border-t-4 border-kg bg-white p-2 text-ink shadow-2xl ring-1 ring-black/5" onClick={close}>
            <div className={wide ? 'grid grid-cols-2' : ''}>
              {links.map((l) => (<Link key={l.href} href={l.href} className={itemCls}><span className="block font-semibold">{l.label}</span>{l.note && <span className="block text-sm text-muted">{l.note}</span>}</Link>))}
            </div>
            {foot && <Link href={foot.href} className={`${itemCls} mt-1 border-t border-line font-display font-bold uppercase tracking-wide text-kg-dark`}>{foot.label}</Link>}
          </div>
        </div>
      )}
    </div>
  )

  return (
    <header className="sticky top-0 z-50">
      <div className="band-ink border-b border-white/10">
        <div className="container-x grid grid-cols-[auto_1fr_auto] items-center gap-4 py-2 text-[13px] font-semibold text-white/85">
          <nav aria-label="Utility left" className="flex gap-4">
            <Link href="/contact" className="hover:text-kg">Contact Us</Link>
            <Link href="/blog" className="hover:text-kg">Our Blog</Link>
          </nav>
          <RotatingLine />
          <nav aria-label="Utility right" className="col-start-3 flex items-center gap-4 lg:col-start-auto">
            <Link href="/service-areas" className="hidden hover:text-kg sm:block">Service Areas</Link>
            <a href={PHONE_HREF} className="flex items-center gap-1.5 text-kg hover:underline"><Phone size={13} aria-hidden />{PHONE}</a>
          </nav>
        </div>
      </div>

      <div ref={ref} className="border-b border-line bg-white/95 shadow-md shadow-black/5 backdrop-blur">
        <div className="container-x flex items-center justify-between gap-2 py-2.5">
          <Link href="/" onClick={close} aria-label="Home" className="min-w-0"><Logo /></Link>

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
            <Link href="/" className={navBtn}>Home</Link>
            {group('services', 'Services', NAV_SERVICES.map((s) => ({ href: `/services/${s.slug}`, label: s.label })), { href: '/services', label: 'All services →' }, true)}
            {group('areas', 'Service Areas', AREAS_NAV, { href: '/service-areas', label: 'All 21 service areas →' })}
            {group('about', 'About', ABOUT)}
            <Link href="/blog" className={navBtn}>Blog</Link>
          </nav>

          <div className="hidden items-center gap-2.5 xl:flex">
            <a href={PHONE_HREF} className="flex items-center gap-2.5 rounded bg-ink px-4 py-2 text-white hover:bg-steel-3">
              <span className="pulse-dot flex h-8 w-8 items-center justify-center rounded-full bg-kg text-ink"><Siren size={16} aria-hidden /></span>
              <span className="leading-none"><span className="block text-[10px] font-bold uppercase tracking-widest text-kg">24/7 Roadside</span><span className="whitespace-nowrap font-display text-xl font-extrabold">{PHONE}</span></span>
            </a>
            <Link href="/request-service" className="btn btn-kg whitespace-nowrap py-3">Request Service</Link>
          </div>

          <div className="flex shrink-0 items-center gap-1 xl:hidden">
            <a href={PHONE_HREF} className="btn btn-kg-dark px-3 py-2.5 text-sm hover:translate-y-0" aria-label={`Call 24/7 roadside ${PHONE}`}><Phone size={16} aria-hidden /><span className="hidden sm:inline">24/7</span></a>
            <button className="-mr-2 rounded p-2" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={28} /></button>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-ink text-white" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="container-x flex items-center justify-between py-3">
            <Logo dark sub={false} />
            <button onClick={close} aria-label="Close menu" className="p-2"><X size={28} /></button>
          </div>
          <div className="hazard-thin" aria-hidden />
          <div className="container-x pb-10" onClick={(e) => { if ((e.target as HTMLElement).closest('a')) close() }}>
            <a href={PHONE_HREF} className="btn btn-kg-dark mt-6 w-full py-4 text-lg"><Siren size={20} aria-hidden />24/7 Roadside: {PHONE}</a>
            <ul className="mt-6 space-y-1 font-display text-2xl font-bold uppercase">
              <li><Link className="block py-2" href="/">Home</Link></li>
              <li><Link className="block py-2" href="/services">Services</Link></li>
              {NAV_SERVICES.map((s) => (<li key={s.slug}><Link className="block py-1 pl-4 font-sans text-base font-medium normal-case text-white/75" href={`/services/${s.slug}`}>{s.label}</Link></li>))}
              <li><Link className="block py-2" href="/service-areas">Service Areas</Link></li>
              <li><Link className="block py-2" href="/fleet-services">Fleet Accounts</Link></li>
              <li><Link className="block py-2" href="/about">About Us</Link></li>
              <li><Link className="block py-2" href="/blog">Our Blog</Link></li>
              <li><Link className="block py-2" href="/careers">Careers</Link></li>
              <li><Link className="block py-2" href="/faq">FAQ</Link></li>
              <li><Link className="block py-2" href="/contact">Contact Us</Link></li>
            </ul>
            <Link href="/request-service" className="btn btn-kg mt-6 w-full">Request service</Link>
          </div>
        </div>
      )}
    </header>
  )
}
