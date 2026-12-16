import type { MetadataRoute } from 'next'
import { ALL_AREAS } from '@/data/areas'
import { POSTS } from '@/data/blog'
import { areaPhoto, postPhoto, servicePhoto } from '@/data/photos'
import { SERVICES } from '@/data/services'
import { SITE_URL } from '@/data/site'

// lastModified is the build date, so Google sees fresh dates whenever the site is redeployed.
const BUILT = new Date()
const img = (src: string) => [SITE_URL + src]

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number, MetadataRoute.Sitemap[number]['changeFrequency']][] = [
    ['', 1, 'weekly'], ['/services', 0.9, 'monthly'], ['/service-areas', 0.9, 'monthly'], ['/request-service', 0.8, 'yearly'], ['/contact', 0.8, 'yearly'],
    ['/fleet-services', 0.8, 'monthly'], ['/about', 0.7, 'yearly'], ['/faq', 0.7, 'monthly'], ['/blog', 0.7, 'weekly'], ['/careers', 0.5, 'monthly'],
    ['/privacy', 0.2, 'yearly'], ['/photo-credits', 0.2, 'yearly'],
  ]
  return [
    ...pages.map(([p, priority, changeFrequency]) => ({ url: `${SITE_URL}${p}/`, lastModified: BUILT, changeFrequency, priority })),
    ...SERVICES.map((s) => ({ url: `${SITE_URL}/services/${s.slug}/`, lastModified: BUILT, changeFrequency: 'monthly' as const, priority: 0.9, images: img(servicePhoto(s.slug).src) })),
    ...ALL_AREAS.map((a) => ({ url: `${SITE_URL}/service-areas/${a.slug}/`, lastModified: BUILT, changeFrequency: 'monthly' as const, priority: a.kind === 'home' || a.kind === 'corridor' ? 0.9 : 0.7, images: img(areaPhoto(a.slug).src) })),
    ...POSTS.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}/`, lastModified: p.date, changeFrequency: 'yearly' as const, priority: 0.6, images: img(postPhoto(p.slug).src) })),
  ]
}
