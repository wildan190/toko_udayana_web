import { faqs, features, heroHighlights, orderSteps, testimonials } from '#shared/models/content.model'
import { siteConfig } from '#shared/models/site.model'
import { formatNumber } from '#shared/utils/site'

/**
 * ViewModel konten beranda: menyiapkan data statis (fitur, langkah,
 * testimoni, FAQ) dan statistik yang ditampilkan di landing page.
 */
export function useHomeViewModel() {
  const { products, categories: catalogCategories } = useCatalogViewModel()
  const ratingValue = formatNumber(siteConfig.rating.value)

  const stats = computed(() => [
    {
      value: ratingValue,
      label: `Rating dari ${siteConfig.rating.count} ulasan Google`,
      icon: 'i-lucide-star',
      highlightIcon: true
    },
    {
      value: `${products.value.length}`,
      label: 'Produk pilihan di katalog',
      icon: 'i-lucide-package',
      highlightIcon: false
    },
    {
      value: `${catalogCategories.value.length}`,
      label: 'Kategori kebutuhan harian',
      icon: 'i-lucide-layout-grid',
      highlightIcon: false
    },
    {
      value: '2',
      label: 'Cara belanja: datang atau WhatsApp',
      icon: 'i-lucide-message-circle',
      highlightIcon: false
    }
  ])

  const categories = computed(() => catalogCategories.value.map(category => ({
    ...category,
    productCount: products.value.filter(product => product.categoryId === category.id).length
  })))

  const faqItems = faqs.map((faq, index) => ({
    label: faq.label,
    content: faq.content,
    value: `faq-${index}`
  }))

  return {
    heroHighlights,
    stats,
    categories,
    features,
    orderSteps,
    testimonials,
    faqItems,
    ratingValue
  }
}
