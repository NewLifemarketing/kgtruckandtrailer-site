import { POSTS, getPost } from '@/data/blog'
import { postPhoto } from '@/data/photos'
import { ogCard } from '@/lib/og'

export const dynamic = 'force-static'
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }))

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = getPost(slug)!
  return ogCard({ eyebrow: `From the shop · ${p.category}`, title: p.title, photoSrc: postPhoto(slug).src, footer: 'Tips from licensed heavy-duty technicians' })
}
