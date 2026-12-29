import { ChevronDown, ClipboardCheck, Clock, Cog, Construction, Container, Cpu, Disc3, Gauge, Lightbulb, MapPinned, ShieldCheck, Siren, Snowflake, Truck, Wind, Wrench } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { Photo } from '@/data/media'
import { SITE_URL, type Faq } from '@/data/site'

const ICONS = { Siren, Truck, Container, Construction, Cog, MapPinned, Disc3, Cpu, Wind, ClipboardCheck, Snowflake, Gauge, Lightbulb, Wrench, ShieldCheck, Clock }
export function Icon({ name, size = 26, className = '' }: { name: string; size?: number; className?: string }) {
  const I = ICONS[name as keyof typeof ICONS] ?? Wrench
  return <I size={size} className={className} aria-hidden />
}

export function JsonLd({ data }: { data: object | object[] }) {
  const items = Array.isArray(data) ? data : [data]
  return (<>{items.map((d, i) => (<script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, '\\u003c') }} />))}</>)
}

export type Crumb = { name: string; href?: string }

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm font-medium text-white/65">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li><Link href="/" className="hover:text-kg">Home</Link></li>
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5"><span aria-hidden className="text-kg">/</span>{it.href ? <Link href={it.href} className="hover:text-kg">{it.name}</Link> : <span className="text-white">{it.name}</span>}</li>
        ))}
      </ol>
    </nav>
  )
}

export function breadcrumbLd(items: Crumb[]) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', href: '/' }, ...items].map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.href ? `${SITE_URL}${it.href.replace(/\/?$/, '/')}` : undefined })),
  }
}

// eyebrowH1: the small green line becomes the page's H1 (keyword) and the big header becomes a styled <p>. Looks identical.
export function PageHero({ eyebrow, eyebrowH1, title, intro, crumbs, icon, aside, image, children }: { eyebrow?: string; eyebrowH1?: boolean; title: string; intro?: string; crumbs?: Crumb[]; icon?: string; aside?: React.ReactNode; image?: Photo; children?: React.ReactNode }) {
  return (
    <section className="on-dark band-ink relative isolate overflow-hidden">
      {image && <Image src={image.src} alt={image.alt ?? ''} fill priority sizes="100vw" className="-z-20 object-cover" style={{ objectPosition: image.pos ?? 'center' }} />}
      {image && <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(11,14,18,.94)_0%,rgba(11,14,18,.78)_45%,rgba(11,14,18,.35)_100%)]" />}
      <div className="grid-lines glow-kg absolute inset-0 -z-10" />
      {icon && !image && <Icon name={icon} size={520} className="pointer-events-none absolute -right-24 -top-16 -z-10 text-white/[0.035]" />}
      <div className={`container-x relative grid gap-10 ${image ? 'py-16 sm:py-28' : 'py-14 sm:py-20'} ${aside ? 'lg:grid-cols-[1fr_30rem] lg:items-center' : ''}`}>
        <div>
          {crumbs && <Breadcrumbs items={crumbs} />}
          {eyebrow && (eyebrowH1 ? <h1 className="eyebrow mt-6" style={{ lineHeight: 1.5 }}>{eyebrow}</h1> : <p className="eyebrow mt-6">{eyebrow}</p>)}
          {eyebrowH1
            ? <p className="font-display mt-3 max-w-4xl text-5xl font-extrabold uppercase leading-[0.98] [text-shadow:0_3px_18px_rgba(0,0,0,.5)] sm:text-6xl lg:text-7xl">{title}</p>
            : <h1 className="mt-3 max-w-4xl text-5xl font-extrabold [text-shadow:0_3px_18px_rgba(0,0,0,.5)] sm:text-6xl lg:text-7xl">{title}</h1>}
          {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85 [text-shadow:0_2px_10px_rgba(0,0,0,.6)] sm:text-xl">{intro}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {aside}
      </div>
      <div className="hazard-thin" aria-hidden />
    </section>
  )
}

export function SectionHead({ eyebrow, title, intro, center, dark }: { eyebrow?: string; title: string; intro?: string; center?: boolean; dark?: boolean }) {
  return (
    <div className={`${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${dark ? 'on-dark' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-2 text-4xl font-extrabold sm:text-5xl lg:text-6xl">{title}</h2>
      {intro && <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-white/75' : 'text-muted'}`}>{intro}</p>}
    </div>
  )
}

export function FaqList({ faqs, title = 'Frequently asked questions', eyebrow = 'FAQ', intro }: { faqs: Faq[]; title?: string; eyebrow?: string; intro?: string }) {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  return (
    <section className="band-concrete grid-lines-dark py-16 sm:py-20" aria-labelledby="faq-h">
      <JsonLd data={ld} />
      <div className="container-x grid gap-10 lg:grid-cols-[22rem_1fr]">
        <div id="faq-h"><SectionHead eyebrow={eyebrow} title={title} intro={intro ?? 'Straight answers. Still have a question? Call us any time.'} /></div>
        <div className="divide-y divide-line rounded-md border border-line bg-white shadow-sm">
          {faqs.map((f) => (
            <details key={f.q} className="group p-5 sm:p-6">
              <summary className="flex items-center justify-between gap-4 font-display text-xl font-bold sm:text-2xl">{f.q}<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-ink text-kg"><ChevronDown className="faq-chevron transition" size={20} aria-hidden /></span></summary>
              <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
