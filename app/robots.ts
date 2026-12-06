import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

/**
 * Open to every search engine, and explicitly open to AI answer engines
 * (ChatGPT, Claude, Perplexity, Gemini, Apple, Bing Copilot …) so Yseer can be cited in AI answers (GEO).
 */
const AI_CRAWLERS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'GoogleOther',
  'Applebot', 'Applebot-Extended',
  'Bingbot', 'DuckAssistBot', 'CCBot', 'Meta-ExternalAgent', 'Meta-ExternalFetcher',
  'Amazonbot', 'YouBot', 'MistralAI-User', 'cohere-ai',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/_next/static/chunks/*.map'] },
      { userAgent: AI_CRAWLERS, allow: '/' },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
