import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import Image from 'next/image'
import { JsonLd, PageHero, breadcrumbLd } from '@/components/ui'
import { STOCK } from '@/data/media'

export const metadata: Metadata = pageMeta({ title: 'Photo Credits', description: `Credits and Creative Commons licences for the truck, highway and Northern Ontario photographs used on the KG Truck and Trailer website.`, path: '/photo-credits' })

export default function CreditsPage() {
  const photos = Object.values(STOCK)
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: 'Photo Credits', href: '/photo-credits' }])} />
      <PageHero title="Photo credits" intro="Some photos on this site are used under free licences from Wikimedia Commons. Thank you to the photographers." crumbs={[{ name: 'Photo Credits' }]} />
      <section className="py-14">
        <ul className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((p) => (
            <li key={p.src} className="flex gap-4 rounded-md border border-line bg-white p-3">
              <span className="relative h-20 w-28 shrink-0 overflow-hidden rounded bg-ink"><Image src={p.src} alt={p.alt} fill sizes="112px" className="object-cover" /></span>
              <span className="min-w-0 text-sm">
                <span className="block font-semibold">{p.alt}</span>
                <span className="block text-muted">Photo: {p.author || 'Unknown'} · {p.license}</span>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="block truncate text-kg-dark underline">Source on Wikimedia Commons</a>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
