import { ALL_AREAS } from '@/data/areas'
import { POSTS } from '@/data/blog'
import { SERVICES } from '@/data/services'
import { ADDRESS, BRAND, EMAILS, HOURS, PHONE, SITE_URL, TECH_COUNT } from '@/data/site'

export const dynamic = 'force-static'

// llms.txt: a plain-text summary that ChatGPT, Perplexity, Claude and Google's AI answers can read and cite.
export function GET() {
  const body = `# ${BRAND}

> Heavy-duty repair shop in Thunder Bay, Ontario, Canada. 24/7 emergency roadside repair for transport trucks on Highways 11, 17 and 61, plus heavy truck, semi trailer and diesel repair across Northwestern Ontario, by ${TECH_COUNT} licensed heavy-duty technicians.

- Phone (24/7 emergency line): ${PHONE}
- Address: ${ADDRESS}
- Email: ${EMAILS.join(', ')}
${HOURS.map(([k, v]) => `- ${k}: ${v}`).join('\n')}
- Makes: Freightliner, Peterbilt, Kenworth, Volvo, Mack, International, Western Star
- Customers: owner-operators, trucking fleets and long-haul carriers, logging, mining and construction truck fleets

## Services
${SERVICES.map((s) => `- [${s.name}](${SITE_URL}/services/${s.slug}/): ${s.short}`).join('\n')}

## Service areas
${ALL_AREAS.map((a) => `- [${a.name}](${SITE_URL}/service-areas/${a.slug}/)${a.kind === 'corridor' ? `: 24/7 roadside, ${a.region}` : a.kind === 'home' ? ': home base and shop' : `: about ${a.km} km from Thunder Bay via ${a.highway}`}`).join('\n')}

## Key pages
- [Request service](${SITE_URL}/request-service/)
- [Fleet maintenance accounts](${SITE_URL}/fleet-services/)
- [FAQ](${SITE_URL}/faq/)
- [About](${SITE_URL}/about/)
- [Contact](${SITE_URL}/contact/)

## Articles
${POSTS.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}/): ${p.description}`).join('\n')}
`
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
