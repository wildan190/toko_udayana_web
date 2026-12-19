import { siteConfig } from '#shared/models/site.model'
import { buildHomePageSchema, buildPrivacyPageSchema, serializeJsonLd } from '#shared/utils/seo'
import { absoluteUrl, resolveSiteUrl } from '#shared/utils/site'

function useSiteBaseUrl() {
  const runtimeConfig = useRuntimeConfig()
  return computed(() => resolveSiteUrl(runtimeConfig.public.siteUrl))
}

function buildGeoMeta() {
  return [
    { name: 'geo.region', content: 'ID-BA' },
    { name: 'geo.placename', content: 'Denpasar, Bali' },
    { name: 'geo.position', content: `${siteConfig.geo.latitude};${siteConfig.geo.longitude}` },
    { name: 'ICBM', content: `${siteConfig.geo.latitude}, ${siteConfig.geo.longitude}` },
    { name: 'theme-color', content: siteConfig.seo.themeColor },
    { name: 'format-detection', content: 'telephone=yes' }
  ]
}

/**
 * ViewModel SEO beranda: title, description, keywords, canonical,
 * Open Graph, Twitter Card, geo meta, dan JSON-LD.
 */
export function useHomeSeo() {
  const baseUrl = useSiteBaseUrl()
  const { products } = useCatalogViewModel()
  const canonical = computed(() => `${baseUrl.value}/`)
  const ogImage = computed(() => absoluteUrl(baseUrl.value, siteConfig.seo.ogImage.path))

  useSeoMeta({
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    author: siteConfig.name,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'website',
    ogSiteName: siteConfig.name,
    ogLocale: siteConfig.seo.locale,
    ogTitle: siteConfig.seo.ogTitle,
    ogDescription: siteConfig.seo.ogDescription,
    ogUrl: canonical,
    ogImage,
    ogImageWidth: siteConfig.seo.ogImage.width,
    ogImageHeight: siteConfig.seo.ogImage.height,
    ogImageAlt: siteConfig.seo.ogImage.alt,
    twitterCard: 'summary_large_image',
    twitterTitle: siteConfig.seo.ogTitle,
    twitterDescription: siteConfig.seo.ogDescription,
    twitterImage: ogImage,
    twitterImageAlt: siteConfig.seo.ogImage.alt
  })

  useHead(() => ({
    link: [
      { rel: 'canonical', href: canonical.value },
      { rel: 'alternate', hreflang: siteConfig.seo.language, href: canonical.value }
    ],
    meta: [
      { name: 'keywords', content: siteConfig.seo.keywords.join(', ') },
      ...buildGeoMeta()
    ],
    script: [
      {
        key: 'schema-home',
        type: 'application/ld+json',
        innerHTML: serializeJsonLd(buildHomePageSchema(baseUrl.value, products.value))
      }
    ]
  }))
}

/**
 * ViewModel SEO halaman kebijakan privasi.
 */
export function usePrivacySeo() {
  const baseUrl = useSiteBaseUrl()
  const canonical = computed(() => `${baseUrl.value}/kebijakan-privasi`)
  const ogImage = computed(() => absoluteUrl(baseUrl.value, siteConfig.seo.ogImage.path))
  const title = `Kebijakan Privasi | ${siteConfig.name}`
  const description = `Pelajari bagaimana ${siteConfig.name} menangani informasi dan data saat Anda menggunakan website serta layanan WhatsApp dan Google Maps.`

  useSeoMeta({
    title,
    description,
    author: siteConfig.name,
    robots: 'index, follow',
    ogType: 'website',
    ogSiteName: siteConfig.name,
    ogLocale: siteConfig.seo.locale,
    ogTitle: title,
    ogDescription: description,
    ogUrl: canonical,
    ogImage,
    ogImageWidth: siteConfig.seo.ogImage.width,
    ogImageHeight: siteConfig.seo.ogImage.height,
    ogImageAlt: siteConfig.seo.ogImage.alt,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: ogImage,
    twitterImageAlt: siteConfig.seo.ogImage.alt
  })

  useHead(() => ({
    link: [
      { rel: 'canonical', href: canonical.value }
    ],
    meta: [
      { name: 'theme-color', content: siteConfig.seo.themeColor }
    ],
    script: [
      {
        key: 'schema-privacy',
        type: 'application/ld+json',
        innerHTML: serializeJsonLd(buildPrivacyPageSchema(baseUrl.value))
      }
    ]
  }))
}
