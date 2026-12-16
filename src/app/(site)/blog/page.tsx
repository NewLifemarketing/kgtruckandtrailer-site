import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import Image from 'next/image'
import Link from 'next/link'
import { STOCK } from '@/data/media'
import { postPhoto } from '@/data/photos'
import { CtaBand } from '@/components/Sections'
import { JsonLd, PageHero, breadcrumbLd } from '@/components/ui'
import { POSTS } from '@/data/blog'

export const metadata: Metadata = pageMeta({ title: 'Truck & Trailer Repair Tips | Blog', description: `Advice from licensed heavy-duty mechanics in Thunder Bay: highway breakdowns, winterizing diesels, derates, air brakes and fleet maintenance.`, path: '/blog' })

const fmt = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString('en-CA', { month: 'long', day: 'numeric', year: 'numeric' })

export default function BlogPage() {
  const [first, ...rest] = POSTS
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: 'Blog', href: '/blog' }])} />
      <PageHero eyebrow="From the shop" title="Tips for drivers, owners & fleets" intro="Straight advice from licensed heavy-duty technicians who work on trucks and trailers in Northern Ontario every day." image={STOCK.hwy11Road} crumbs={[{ name: 'Blog' }]} />
      <section className="py-16 sm:py-20">
        <div className="container-x">
          <Link href={`/blog/${first.slug}`} className="group grid overflow-hidden rounded-md border border-line bg-white shadow-sm md:grid-cols-[1fr_1.2fr]">
            <div className="relative min-h-72 overflow-hidden bg-ink"><Image src={postPhoto(first.slug).src} alt={postPhoto(first.slug).alt} fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" /><span className="absolute left-5 top-5 rounded bg-kg-dark px-2 py-0.5 font-display text-xs font-black uppercase tracking-widest text-white">Latest</span></div>
            <div className="p-8 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-widest text-kg-dark">{first.category} · {fmt(first.date)}</p>
              <h2 className="mt-2 text-4xl font-black leading-none group-hover:text-kg-dark sm:text-5xl">{first.title}</h2>
              <p className="mt-4 text-lg text-muted">{first.description}</p>
              <p className="mt-6 font-display font-bold uppercase tracking-wide">Read the article →</p>
            </div>
          </Link>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-md border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative h-36 overflow-hidden bg-ink"><Image src={postPhoto(p.slug).src} alt={postPhoto(p.slug).alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" /><span className="absolute bottom-3 left-3 rounded bg-kg px-2 py-0.5 font-display text-xs font-black uppercase tracking-widest text-ink">{p.category}</span></div>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-display text-xl font-extrabold normal-case leading-tight group-hover:text-kg-dark">{p.title}</h2>
                    <p className="mt-2 flex-1 text-sm text-muted">{p.description}</p>
                    <p className="mt-4 text-xs font-bold uppercase tracking-widest text-muted">{fmt(p.date)} · {p.readMins} min</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
