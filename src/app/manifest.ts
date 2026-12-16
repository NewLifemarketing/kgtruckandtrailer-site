import type { MetadataRoute } from 'next'
import { BRAND, BRAND_SHORT } from '@/data/site'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND}: 24/7 Truck & Trailer Repair`,
    short_name: BRAND_SHORT,
    description: '24/7 emergency roadside, truck and trailer repair in Thunder Bay and Northwestern Ontario.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0b0e12',
    theme_color: '#0b0e12',
    icons: [{ src: '/brand/kg-icon-512.png', sizes: '512x512', type: 'image/png' }, { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  }
}
