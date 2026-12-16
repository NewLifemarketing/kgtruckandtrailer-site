import { servicePhoto } from '@/data/photos'
import { SERVICES, getService } from '@/data/services'
import { ogCard } from '@/lib/og'

export const dynamic = 'force-static'
export const generateStaticParams = () => SERVICES.map((s) => ({ slug: s.slug }))

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = getService(slug)!
  return ogCard({ eyebrow: 'Thunder Bay · Northwestern Ontario', title: s.name, photoSrc: servicePhoto(slug).src })
}
