import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { PHONE } from '@/data/site'

// Branded 1200x630 share cards (Facebook, LinkedIn, X, iMessage, Google Discover), rendered at build time.
export const OG_SIZE = { width: 1200, height: 630 }
export const OG_TYPE = 'image/png'

const INK = '#0b0e12', YELLOW = '#67bd42'
const hazard = `repeating-linear-gradient(135deg, ${YELLOW} 0 22px, ${INK} 22px 44px)`

const read = (p: string) => readFile(join(/* turbopackIgnore: true */ process.cwd(), p))
const fonts = async () => [
  { name: 'Shoulders', data: await read('src/assets/fonts/BigShoulders-Black.ttf'), weight: 900 as const, style: 'normal' as const },
  { name: 'Barlow', data: await read('src/assets/fonts/Barlow-SemiBold.ttf'), weight: 600 as const, style: 'normal' as const },
]
const mark = async () => `data:image/png;base64,${(await read('public/brand/kg-mark.png')).toString('base64')}`
const photo = async (src?: string) => (src ? `data:image/jpeg;base64,${(await read(join('public', src))).toString('base64')}` : undefined)

export async function ogCard({ eyebrow, title, photoSrc, footer = '24/7 emergency roadside · Thunder Bay & Northwestern Ontario' }: { eyebrow: string; title: string; photoSrc?: string; footer?: string }) {
  const bg = await photo(photoSrc)
  const kg = await mark()
  const size = title.length > 60 ? 64 : title.length > 38 ? 80 : 100
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: INK, color: '#fff', fontFamily: 'Barlow', position: 'relative' }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- satori renders plain img only */}
        {bg && <img src={bg} alt="" width={1200} height={630} style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 630, objectFit: 'cover' }} />}
        <div style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 630, display: 'flex', backgroundImage: 'linear-gradient(90deg, rgba(11,14,18,.95) 0%, rgba(11,14,18,.85) 55%, rgba(11,14,18,.5) 100%)' }} />
        <div style={{ display: 'flex', height: 14, backgroundImage: hazard }} />
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, padding: '44px 64px 0', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- satori renders plain img only */}
            <img src={kg} alt="" width={150} height={62} style={{ width: 150, height: 62 }} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontFamily: 'Shoulders', fontSize: 40, textTransform: 'uppercase', letterSpacing: 1, lineHeight: 1 }}>Truck &amp; Trailer</div>
              <div style={{ fontSize: 16, color: YELLOW, textTransform: 'uppercase', letterSpacing: 5, marginTop: 6 }}>Heavy Duty Repair · Thunder Bay</div>
            </div>
          </div>
          <div style={{ display: 'flex', marginTop: 'auto', fontSize: 24, color: YELLOW, textTransform: 'uppercase', letterSpacing: 4 }}>{eyebrow}</div>
          <div style={{ display: 'flex', fontFamily: 'Shoulders', fontSize: size, lineHeight: 0.95, textTransform: 'uppercase', maxWidth: 1000, marginTop: 10, marginBottom: 36 }}>{title}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: YELLOW, color: INK, padding: '18px 64px', position: 'relative' }}>
          <div style={{ display: 'flex', fontSize: 24 }}>{footer}</div>
          <div style={{ display: 'flex', fontFamily: 'Shoulders', fontSize: 44, lineHeight: 1 }}>{PHONE}</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts() },
  )
}
