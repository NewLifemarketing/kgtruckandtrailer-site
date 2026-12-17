import type { Metadata, Viewport } from 'next'
import { Barlow, Big_Shoulders } from 'next/font/google'
import './globals.css'
import { AdsTracking } from '@/components/AdsTracking'
import { BRAND_SHORT, SITE_URL } from '@/data/site'
import { INDEXABLE, pageMeta } from '@/lib/seo'

const display = Big_Shoulders({ subsets: ['latin'], weight: ['600', '700', '800', '900'], variable: '--font-shoulders' })
const sans = Barlow({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-barlow' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta({
    title: '24/7 Truck & Trailer Repair in Thunder Bay',
    description: 'Truck repair in Thunder Bay, 24/7: truck and trailer repair and roadside assistance for transport trucks on highways and winter roads in Northwestern Ontario.',
    path: '/',
  }),
  applicationName: BRAND_SHORT,
  category: 'Automotive repair',
  formatDetection: { telephone: true, address: true },
  // Paste the Google Search Console / Bing Webmaster codes into these env vars when the domain is verified.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined, other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined },
  // Preview builds stay out of Google. Set SITE_INDEXABLE=true on the live deploy to switch indexing on.
  robots: INDEXABLE ? { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } } : { index: false, follow: false },
}

export const viewport: Viewport = { themeColor: '#0b0e12' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${display.variable} ${sans.variable}`}>
      <body>{children}<AdsTracking /></body>
    </html>
  )
}
