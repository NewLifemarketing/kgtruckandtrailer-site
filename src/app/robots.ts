import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/data/site'
import { INDEXABLE } from '@/lib/seo'

// AI search and assistant crawlers, named so they stay allowed even if the default rule changes.
// Being readable by these is how KG shows up in ChatGPT, Claude, Perplexity, Gemini and Apple answers.
const AI_BOTS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', // OpenAI
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User', // Anthropic
  'PerplexityBot', 'Perplexity-User', // Perplexity
  'Google-Extended', // Gemini / Google AI
  'Applebot', 'Applebot-Extended', // Siri, Apple Maps, Apple Intelligence
  'Bingbot', // Bing, which also feeds ChatGPT search and Copilot
  'DuckAssistBot', 'meta-externalagent', 'CCBot',
]

// Blocks everything until SITE_INDEXABLE=true is set on the live deploy (see src/lib/seo.ts).
export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  if (!INDEXABLE) return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: AI_BOTS, allow: '/' },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
