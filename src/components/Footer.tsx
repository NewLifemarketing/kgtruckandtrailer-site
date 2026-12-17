import { Clock, Mail, MapPin } from 'lucide-react'
import Link from 'next/link'
import { Logo } from '@/components/Logo'
import { AREAS, CORRIDORS } from '@/data/areas'
import { ADDRESS, BRAND, EMAILS, HOURS, MAP_QUERY, NAV_SERVICES, PHONE, PHONE_HREF, TAGLINE } from '@/data/site'

const h = 'font-display text-lg font-extrabold uppercase tracking-wider text-kg'
const a = 'block py-1 text-white/70 hover:text-white'

export function Footer() {
  return (
    <footer className="on-dark band-ink text-white">
      <div className="hazard-thin" aria-hidden />
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_0.8fr]">
        <div>
          <Link href="/" aria-label="Home"><Logo dark /></Link>
          <p className="mt-5 text-white/70">{TAGLINE}. 24/7 emergency roadside for transport trucks across Northwestern Ontario.</p>
          <a href={PHONE_HREF} className="mt-5 block rounded border border-kg/40 bg-white/[0.03] p-4 hover:border-kg">
            <span className="block text-xs font-bold uppercase tracking-widest text-kg">24/7 Emergency roadside</span>
            <span className="font-display text-3xl font-black">{PHONE}</span>
          </a>
          <ul className="mt-5 space-y-2 text-white/80">
            {EMAILS.map((e) => (<li key={e}><a href={`mailto:${e}`} className="flex items-center gap-2 hover:text-kg"><Mail size={16} aria-hidden />{e}</a></li>))}
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-1 shrink-0" aria-hidden />{ADDRESS}</li>
            {HOURS.map(([k, v]) => (<li key={k} className="flex items-start gap-2"><Clock size={16} className="mt-1 shrink-0" aria-hidden /><span><b className="text-white">{k}:</b> {v}</span></li>))}
          </ul>
        </div>
        <div>
          <p className={h}>Services</p>
          <ul className="mt-3">{NAV_SERVICES.map((s) => (<li key={s.slug}><Link className={a} href={`/services/${s.slug}`}>{s.label}</Link></li>))}</ul>
        </div>
        <div>
          <p className={h}>Service areas</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4">
            {AREAS.slice(0, 14).map((x) => (<li key={x.slug}><Link className={a} href={`/service-areas/${x.slug}`}>{x.name}</Link></li>))}
            {CORRIDORS.map((x) => (<li key={x.slug}><Link className={a} href={`/service-areas/${x.slug}`}>{x.name.replace(' (Trans-Canada)', '')}</Link></li>))}
          </ul>
          <Link href="/service-areas" className="mt-2 inline-block font-semibold text-kg">All areas →</Link>
        </div>
        <div>
          <p className={h}>Company</p>
          <ul className="mt-3">
            {[['/about', 'About Us'], ['/fleet-services', 'Fleet Accounts'], ['/blog', 'Blog'], ['/careers', 'Careers'], ['/faq', 'FAQ'], ['/contact', 'Contact'], ['/request-service', 'Request Service'], ['/privacy', 'Privacy Policy']].map(([href, label]) => (
              <li key={href}><Link className={a} href={href}>{label}</Link></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-10">
          <p className="mb-3 flex items-center gap-2 font-display text-lg font-bold uppercase tracking-wide"><MapPin size={18} className="text-kg" aria-hidden />Shop at {ADDRESS}. Serving Northwestern Ontario on Highways 11, 17 and 61.</p>
          <div className="h-72 overflow-hidden rounded border border-white/15 sm:h-80">
            <iframe title={`Map of the ${BRAND} service area`} src={`https://www.google.com/maps?q=${MAP_QUERY}&z=7&output=embed`} className="h-full w-full grayscale-[40%]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-sm text-white/50">
        &copy; {new Date().getFullYear()} {BRAND}. All rights reserved. · <Link href="/privacy" className="hover:text-white">Privacy</Link> · <Link href="/photo-credits" className="hover:text-white">Photo credits</Link>
      </div>
    </footer>
  )
}
