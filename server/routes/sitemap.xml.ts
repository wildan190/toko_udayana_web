import { siteConfig } from '#shared/models/site.model'
import { absoluteUrl, resolveSiteUrl } from '#shared/utils/site'

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function buildUrlEntry(options: {
  loc: string
  lastmod: string
  changefreq: string
  priority: string
  image?: {
    loc: string
    title: string
    caption: string
  }
}): string {
  const lines = [
    '  <url>',
    `    <loc>${escapeXml(options.loc)}</loc>`,
    `    <lastmod>${escapeXml(options.lastmod)}</lastmod>`,
    `    <changefreq>${options.changefreq}</changefreq>`,
    `    <priority>${options.priority}</priority>`
  ]

  if (options.image) {
    lines.push(
      '    <image:image>',
      `      <image:loc>${escapeXml(options.image.loc)}</image:loc>`,
      `      <image:title>${escapeXml(options.image.title)}</image:title>`,
      `      <image:caption>${escapeXml(options.image.caption)}</image:caption>`,
      '    </image:image>'
    )
  }

  lines.push('  </url>')
  return lines.join('\n')
}

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const siteUrl = resolveSiteUrl(config.public.siteUrl)
  const lastmod = siteConfig.seo.updatedAt
  const ogImage = absoluteUrl(siteUrl, siteConfig.seo.ogImage.path)

  const entries = [
    buildUrlEntry({
      loc: `${siteUrl}/`,
      lastmod,
      changefreq: 'weekly',
      priority: '1.0',
      image: {
        loc: ogImage,
        title: `${siteConfig.name} — Sembako Lengkap di Denpasar, Bali`,
        caption: siteConfig.tagline
      }
    }),
    buildUrlEntry({
      loc: `${siteUrl}/kebijakan-privasi`,
      lastmod,
      changefreq: 'yearly',
      priority: '0.2'
    })
  ]

  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...entries,
    '</urlset>',
    ''
  ].join('\n')
})
