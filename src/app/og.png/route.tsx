import { STOCK } from '@/data/media'
import { ogCard } from '@/lib/og'

export const dynamic = 'force-static'

export function GET() {
  return ogCard({ eyebrow: 'Dispatch open 24/7', title: 'Broke down? We roll 24/7.', photoSrc: STOCK.hwy17Snow.src })
}
