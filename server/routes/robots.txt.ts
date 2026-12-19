import { siteConfig } from '#shared/models/site.model'
import { resolveSiteUrl } from '#shared/utils/site'

const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot'
]

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const siteUrl = resolveSiteUrl(config.public.siteUrl)

  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8')

  const lines = [
    `# robots.txt — ${siteConfig.name}`,
    `# Website: ${siteUrl}/`,
    '',
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    '# Mesin pencari dan asisten AI diizinkan membaca konten publik.',
    ...AI_CRAWLERS.flatMap(agent => [
      `User-agent: ${agent}`,
      'Allow: /',
      ''
    ]),
    `Sitemap: ${siteUrl}/sitemap.xml`,
    `# llms.txt: ${siteUrl}/llms.txt`,
    ''
  ]

  return lines.join('\n')
})
