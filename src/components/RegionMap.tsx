import Link from 'next/link'
import { AREAS, CORRIDORS } from '@/data/areas'

// Schematic map of Northwestern Ontario (approximate, for illustration). Projected from lat/lon.
const W = 1000, H = 416
const LON0 = -94.2, LAT0 = 50.15, PX = 113.6, PY = 173.2
const pt = (lat: number, lon: number) => [Math.round((lon - LON0) * PX * 10) / 10, Math.round((LAT0 - lat) * PY * 10) / 10] as const
const path = (pts: [number, number][]) => pts.map(([la, lo], i) => `${i ? 'L' : 'M'}${pt(la, lo).join(',')}`).join(' ')

const SHORE: [number, number][] = [[47.6, -90.5], [47.75, -90.3], [47.96, -89.68], [48.0, -89.58], [48.13, -89.38], [48.3, -89.25], [48.42, -89.2], [48.48, -89.05], [48.38, -88.98], [48.33, -88.88], [48.55, -88.7], [48.75, -88.45], [48.92, -88.28], [48.86, -87.9], [48.8, -87.4], [48.77, -87.1], [48.72, -86.55], [48.66, -86.3], [48.5, -86.0], [48.15, -85.85], [47.95, -85.4], [47.6, -85.4]]
const ISLE_ROYALE: [number, number][] = [[47.86, -89.2], [48.02, -88.75], [48.16, -88.43], [48.1, -88.38], [47.95, -88.75], [47.83, -89.15]]
const BORDER: [number, number][] = [[48.0, -89.58], [48.1, -90.0], [48.25, -90.9], [48.1, -91.5], [48.4, -92.4], [48.6, -93.4], [48.72, -94.2]]
const ROADS: [number, number][][] = [
  [[48.38, -89.25], [48.17, -89.40], [48.0, -89.58]], // Hwy 61
  [[49.78, -92.84], [49.77, -94.2]], // Hwy 17 to Kenora
  [[49.78, -86.54], [49.69, -85.4]], // Hwy 11 east to Hearst
  [[48.72, -86.38], [48.59, -85.4]], // Hwy 17 east to White River
]

const LABEL: Record<string, [number, number, 'start' | 'end' | 'middle']> = {
  'thunder-bay': [14, 26, 'start'], shuniah: [10, -8, 'start'], 'oliver-paipoonge': [-10, -12, 'end'], 'kakabeka-falls': [-10, 16, 'end'],
  neebing: [-10, 18, 'end'], dorion: [10, 4, 'start'], nipigon: [-10, -8, 'end'], 'red-rock': [10, 16, 'start'], schreiber: [-8, -12, 'end'],
  'terrace-bay': [8, -12, 'start'], marathon: [10, -10, 'start'], beardmore: [-10, 4, 'end'], geraldton: [-8, -12, 'end'], longlac: [10, 4, 'start'],
  upsala: [10, 16, 'start'], ignace: [10, -8, 'start'], dryden: [10, -8, 'start'], atikokan: [0, 20, 'middle'], 'fort-frances': [10, 18, 'start'],
}

export function RegionMap({ highlight, className = '', labels = true }: { highlight?: string; className?: string; labels?: boolean }) {
  const [tbx, tby] = pt(48.38, -89.25)
  const corridor = CORRIDORS.find((c) => c.slug === highlight)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label="Map of our Northwestern Ontario service area: Thunder Bay, Highway 11 and Highway 17">
      <defs>
        <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,.05)" /></pattern>
        <linearGradient id="lake" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1d3a52" /><stop offset="1" stopColor="#12263a" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="#151a20" />
      <rect width={W} height={H} fill="url(#map-grid)" />
      <path d={`${path(SHORE)} Z`} fill="url(#lake)" stroke="#3b6a8f" strokeWidth="1.5" />
      <path d={`${path(ISLE_ROYALE)} Z`} fill="#151a20" stroke="#3b6a8f" />
      <ellipse cx={pt(49.8, -88.5)[0]} cy={pt(49.8, -88.5)[1]} rx="40" ry="58" fill="url(#lake)" stroke="#3b6a8f" />
      <text x={pt(48.15, -87.2)[0]} y={pt(48.15, -87.2)[1]} fill="#5b8bb0" fontSize="18" fontStyle="italic" letterSpacing="6" textAnchor="middle">LAKE SUPERIOR</text>
      <text x={pt(49.8, -88.5)[0]} y={pt(49.8, -88.5)[1] + 4} fill="#5b8bb0" fontSize="10" fontStyle="italic" textAnchor="middle">Lake Nipigon</text>
      <path d={path(BORDER)} fill="none" stroke="#6b7280" strokeDasharray="6 5" strokeWidth="1.2" />
      <text x={pt(48.05, -92.6)[0]} y={pt(48.05, -92.6)[1]} fill="#6b7280" fontSize="11" letterSpacing="3">MINNESOTA, USA</text>

      {[100, 200, 300].map((km) => (
        <g key={km}>
          <circle cx={tbx} cy={tby} r={(km / 111) * PY} fill="none" stroke="rgba(103,189,66,.22)" strokeDasharray="3 6" />
          <text x={tbx + 4} y={tby - (km / 111) * PY - 4} fill="rgba(103,189,66,.55)" fontSize="11" fontWeight="700">{km} km</text>
        </g>
      ))}

      {ROADS.map((r, i) => <path key={i} d={path(r)} fill="none" stroke="#56606b" strokeWidth="3" strokeLinecap="round" />)}
      {CORRIDORS.map((c) => <path key={c.slug} d={path(c.route!)} fill="none" stroke={corridor?.slug === c.slug ? '#2e7d1b' : '#3d6b2a'} strokeWidth={corridor?.slug === c.slug ? 7 : 4} strokeLinecap="round" strokeLinejoin="round" />)}
      {corridor && <path d={path(corridor.route!)} fill="none" stroke="#67bd42" strokeWidth="2" strokeDasharray="10 8" strokeLinecap="round" />}

      {[['17', 49.2, -91.0], ['17', 49.0, -86.8], ['11', 49.38, -88.15], ['11', 48.58, -90.9], ['61', 48.2, -89.6]].map(([n, la, lo]) => {
        const [x, y] = pt(la as number, lo as number)
        return <g key={`${n}${la}`} transform={`translate(${x},${y})`}><rect x="-13" y="-10" width="26" height="20" rx="3" fill="#fff" /><text y="5" fill="#0b0e12" fontSize="13" fontWeight="800" textAnchor="middle">{n}</text></g>
      })}

      {AREAS.map((a) => {
        const [x, y] = pt(a.lat, a.lon)
        const on = highlight === a.slug
        const home = a.kind === 'home'
        const [dx, dy, anchor] = LABEL[a.slug] ?? [10, 4, 'start']
        return (
          <Link key={a.slug} href={`/service-areas/${a.slug}`} className="map-town" aria-label={a.name}>
            {(home || on) && <circle cx={x} cy={y} r="16" fill={home ? 'rgba(103,189,66,.25)' : 'rgba(46,125,27,.3)'} />}
            <circle cx={x} cy={y} r={home ? 9 : on ? 8 : 5.5} fill={on ? '#2e7d1b' : '#67bd42'} stroke="#0b0e12" strokeWidth="2" />
            {labels && <text x={x + dx} y={y + dy} fill={on || home ? '#fff' : '#cbd2da'} fontSize={home ? 17 : on ? 15 : 12.5} fontWeight={home || on ? 800 : 600} textAnchor={anchor} style={{ paintOrder: 'stroke' }} stroke="#151a20" strokeWidth="4">{a.name.replace(' (Greenstone)', '').replace(' & Murillo', '').replace(' & Pigeon River', '')}</text>}
          </Link>
        )
      })}
    </svg>
  )
}
