import { ALL_AREAS, getArea } from '@/data/areas'
import { areaPhoto } from '@/data/photos'
import { ogCard } from '@/lib/og'

export const dynamic = 'force-static'
export const generateStaticParams = () => ALL_AREAS.map((a) => ({ slug: a.slug }))

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const a = getArea(slug)!
  const corridor = a.kind === 'corridor'
  return ogCard({
    eyebrow: corridor ? `24/7 roadside · ${a.region}` : a.kind === 'home' ? 'Home base · 2100 Mountdale Ave' : `${a.highway} · ~${a.km} km from Thunder Bay`,
    title: corridor ? `${a.name} truck roadside` : a.kind === 'home' ? 'Truck & heavy-duty mechanic in Thunder Bay' : `Truck repair & mechanic in ${a.name}`,
    photoSrc: areaPhoto(slug).src,
  })
}
