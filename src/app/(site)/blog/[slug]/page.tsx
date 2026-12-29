import { ArrowRight, Phone, Siren } from 'lucide-react'
import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CtaBand } from '@/components/Sections'
import { Icon, JsonLd, PageHero, breadcrumbLd } from '@/components/ui'
import { RichText } from '@/components/RichText'
import { POSTS, getPost } from '@/data/blog'
import { getService } from '@/data/services'
import { postPhoto } from '@/data/photos'
import { BRAND, PHONE, PHONE_HREF, SITE_URL } from '@/data/site'

export const dynamicParams = false
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug)
  if (!p) return {}
  return pageMeta({ ownImage: true, title: p.seoTitle ?? p.title, description: p.description, path: `/blog/${p.slug}`, type: 'article', publishedTime: p.date, modifiedTime: p.date, section: p.category })
}

const fmt = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString('en-CA', { month: 'long', day: 'numeric', year: 'numeric' })

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug)
  if (!p) notFound()
  const services = p.related.map(getService).filter((s) => !!s)
  const more = POSTS.filter((x) => x.slug !== p.slug).slice(0, 3)
  const ld = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date,
    image: `${SITE_URL}${postPhoto(p.slug).src}`, articleSection: p.category, inLanguage: 'en-CA',
    wordCount: p.sections.flatMap((x) => [...x.p, ...(x.list ?? [])]).join(' ').split(/\s+/).length, timeRequired: `PT${p.readMins}M`,
    about: services.map((s) => ({ '@type': 'Service', name: s.name, url: `${SITE_URL}/services/${s.slug}/` })),
    author: { '@type': 'Organization', name: BRAND, url: SITE_URL }, publisher: { '@id': `${SITE_URL}/#business` }, mainEntityOfPage: `${SITE_URL}/blog/${p.slug}/`,
  }
  /* Only emitted when the post actually has questions on the page. FAQPage
   * schema describing an FAQ a reader cannot see is exactly what Google's
   * structured data guidelines call out, and it is a manual action risk, not
   * a free rich result. */
  const faqLd = p.faqs?.length
    ? {
      '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: 'en-CA',
      mainEntity: p.faqs.map((f) => ({
        '@type': 'Question', name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') },
      })),
    }
    : null
  return (
    <>
      <JsonLd data={[ld, ...(faqLd ? [faqLd] : []), breadcrumbLd([{ name: 'Blog', href: '/blog' }, { name: p.title, href: `/blog/${p.slug}` }])]} />
      <PageHero eyebrow={`${p.category} · ${p.readMins} min read`} title={p.title} intro={p.description} image={postPhoto(p.slug)} crumbs={[{ name: 'Blog', href: '/blog' }, { name: p.category }]} />
      <article className="py-14 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_20rem]">
          <div className="prose-hd max-w-3xl text-lg">
            <p className="!text-sm font-bold uppercase tracking-widest !text-ink">Published {fmt(p.date)} by the {BRAND} team</p>
            {p.sections.map((s, i) => (
              <div key={i}>
                {s.h && <h2>{s.h}</h2>}
                {s.p.filter(Boolean).map((t) => (<p key={t}><RichText>{t}</RichText></p>))}
                {s.list && <ul>{s.list.map((l) => (<li key={l}><RichText>{l}</RichText></li>))}</ul>}
              </div>
            ))}
            {p.faqs && p.faqs.length > 0 && (
              <div>
                <h2>Questions we get asked</h2>
                <dl className="not-prose mt-6 space-y-5">
                  {p.faqs.map((f) => (
                    <div key={f.q} className="rounded-md border border-line bg-white p-5">
                      <dt className="font-display text-lg font-extrabold leading-tight">{f.q}</dt>
                      <dd className="mt-2 text-base leading-relaxed"><RichText>{f.a}</RichText></dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
          <aside className="space-y-5 lg:sticky lg:top-32 lg:self-start">
            <a href={PHONE_HREF} className="on-dark band-ink block overflow-hidden rounded-md">
              <div className="hazard-thin" aria-hidden />
              <div className="p-6"><p className="flex items-center gap-2 font-display text-sm font-black uppercase tracking-[.2em] text-kg-dark"><Siren size={16} aria-hidden />24/7 roadside</p><p className="mt-1 font-display text-4xl font-black">{PHONE}</p><p className="mt-2 text-sm text-white/70">Licensed heavy-duty technicians, Thunder Bay and Northwestern Ontario.</p><span className="btn btn-kg-dark mt-4 w-full"><Phone size={16} aria-hidden />Call now</span></div>
            </a>
            {services.length > 0 && (
              <div className="rounded-md border border-line bg-white p-5">
                <p className="font-display text-lg font-black uppercase">Related services</p>
                <ul className="mt-3 space-y-2">{services.map((s) => (<li key={s.slug}><Link href={`/services/${s.slug}`} className="flex items-center gap-3 rounded p-2 font-semibold hover:bg-concrete"><span className="flex h-9 w-9 items-center justify-center rounded bg-ink text-kg"><Icon name={s.icon} size={18} /></span>{s.name}</Link></li>))}</ul>
              </div>
            )}
          </aside>
        </div>
      </article>
      <section className="band-concrete py-14">
        <div className="container-x">
          <h2 className="text-4xl font-black">More from the shop</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">{more.map((x) => (<li key={x.slug}><Link href={`/blog/${x.slug}`} className="group flex h-full flex-col rounded-md border border-line bg-white p-5 hover:border-ink"><span className="text-xs font-bold uppercase tracking-widest text-kg-dark">{x.category}</span><span className="mt-1 flex-1 font-display text-xl font-extrabold leading-tight group-hover:text-kg-dark">{x.title}</span><span className="mt-3 inline-flex items-center gap-1 text-sm font-bold">Read <ArrowRight size={14} aria-hidden /></span></Link></li>))}</ul>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
