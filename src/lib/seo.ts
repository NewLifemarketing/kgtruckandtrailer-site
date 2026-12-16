import type { Metadata } from 'next'
import { BRAND_SHORT } from '@/data/site'

// Search-engine switch. The site stays noindex until SITE_INDEXABLE=true is set on the production deploy.
export const INDEXABLE = process.env.SITE_INDEXABLE === 'true'

// Share cards are made at build time by the og.png/route.tsx files.
const DEFAULT_ALT = `${BRAND_SHORT}: 24/7 truck and trailer repair in Thunder Bay`

const MAX_TITLE = 65 // Google cuts titles at roughly 580px, about 60 to 65 characters

// The brand is added to the end only when the whole title still fits, so the keywords never get cut off.
export const fullTitle = (title: string) => {
  const branded = `${title} | ${BRAND_SHORT}`
  return title.includes(BRAND_SHORT) || branded.length > MAX_TITLE ? title : branded
}

type PageMetaInput = { ownImage?: boolean; title: string; description: string; path: string; type?: 'website' | 'article'; publishedTime?: string; modifiedTime?: string; section?: string }

// One place for every page's title, description, canonical, Open Graph and X card.
// Pages with their own og.png (services, areas, posts) pass ownImage to use that card instead of the default.
export function pageMeta({ ownImage, title, description, path, type = 'website', publishedTime, modifiedTime, section }: PageMetaInput): Metadata {
  const t = fullTitle(title)
  const image = { url: ownImage ? `${path}/og.png` : '/og.png', width: 1200, height: 630, alt: ownImage ? t : DEFAULT_ALT }
  return {
    title: { absolute: t },
    description,
    alternates: { canonical: path },
    openGraph: { title: t, description, url: path, type, siteName: BRAND_SHORT, locale: 'en_CA', images: [image], ...(type === 'article' ? { publishedTime, modifiedTime, section } : {}) },
    twitter: { card: 'summary_large_image', title: t, description, images: [image.url] },
  }
}
