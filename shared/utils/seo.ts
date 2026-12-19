import type { Product } from '../models/product.model'
import { faqs } from '../models/content.model'
import { siteConfig } from '../models/site.model'
import { absoluteUrl, resolveSiteUrl } from './site'

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

/**
 * Schema utama beranda:
 * WebSite, WebPage, LocalBusiness/GroceryStore, ItemList Product, dan FAQPage.
 */
export function buildHomePageSchema(siteUrl: string, catalogProducts: Product[] = []) {
  const base = resolveSiteUrl(siteUrl)
  const pageUrl = `${base}/`
  const storeId = `${base}/#store`
  const websiteId = `${base}/#website`
  const webpageId = `${base}/#webpage`
  const imageUrl = absoluteUrl(base, siteConfig.seo.ogImage.path)
  const logoUrl = absoluteUrl(base, siteConfig.logoPath)

  const website = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: pageUrl,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    description: siteConfig.description,
    inLanguage: siteConfig.seo.language,
    publisher: { '@id': storeId }
  }

  const webpage = {
    '@type': 'WebPage',
    '@id': webpageId,
    url: pageUrl,
    name: siteConfig.seo.title,
    description: siteConfig.seo.description,
    inLanguage: siteConfig.seo.language,
    isPartOf: { '@id': websiteId },
    about: { '@id': storeId },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: imageUrl,
      width: siteConfig.seo.ogImage.width,
      height: siteConfig.seo.ogImage.height
    },
    dateModified: siteConfig.seo.updatedAt
  }

  const store = {
    '@type': ['LocalBusiness', 'GroceryStore'],
    '@id': storeId,
    name: siteConfig.name,
    alternateName: 'SEMBAKO UDAYANA',
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    url: pageUrl,
    telephone: siteConfig.phone.e164,
    image: [imageUrl, logoUrl],
    logo: {
      '@type': 'ImageObject',
      url: logoUrl,
      width: 512,
      height: 512
    },
    priceRange: siteConfig.priceRange,
    currenciesAccepted: siteConfig.currency,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude
    },
    hasMap: siteConfig.maps.url,
    sameAs: [siteConfig.maps.url],
    areaServed: [
      { '@type': 'City', name: 'Denpasar' },
      { '@type': 'AdministrativeArea', name: 'Bali' }
    ],
    openingHoursSpecification: siteConfig.hours.schema.map(spec => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: spec.days.map(day => `https://schema.org/${day}`),
      opens: spec.opens,
      closes: spec.closes
    })),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: siteConfig.rating.value,
      reviewCount: siteConfig.rating.count,
      bestRating: 5,
      worstRating: 1
    }
  }

  const productList = {
    '@type': 'ItemList',
    '@id': `${base}/#product-list`,
    name: `Katalog Produk ${siteConfig.name}`,
    description: 'Daftar produk sembako pilihan yang tersedia di Toko Sembako Udayana.',
    numberOfItems: catalogProducts.length,
    itemListElement: catalogProducts.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        '@id': `${base}/#product-${product.id}`,
        name: product.name,
        description: product.description,
        category: product.categoryName,
        ...(product.imageUrl ? { image: product.imageUrl } : {}),
        url: `${base}/#produk`,
        offers: {
          '@type': 'Offer',
          url: `${base}/#produk`,
          price: product.price,
          priceCurrency: siteConfig.currency,
          priceValidUntil: siteConfig.seo.priceValidUntil,
          itemCondition: 'https://schema.org/NewCondition',
          seller: { '@id': storeId }
        }
      }
    }))
  }

  const faqPage = {
    '@type': 'FAQPage',
    '@id': `${base}/#faq-schema`,
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.label,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.content
      }
    }))
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [website, webpage, store, productList, faqPage]
  }
}

export function buildPrivacyPageSchema(siteUrl: string) {
  const base = resolveSiteUrl(siteUrl)
  const pageUrl = `${base}/kebijakan-privasi`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `Kebijakan Privasi | ${siteConfig.name}`,
        description: `Kebijakan privasi ${siteConfig.name} mengenai penggunaan informasi di website.`,
        inLanguage: siteConfig.seo.language,
        isPartOf: { '@id': `${base}/#website` },
        about: { '@id': `${base}/#store` },
        dateModified: siteConfig.seo.updatedAt
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Beranda',
            item: `${base}/`
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Kebijakan Privasi',
            item: pageUrl
          }
        ]
      }
    ]
  }
}
