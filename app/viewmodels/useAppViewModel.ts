import { renderSVG } from 'uqr'
import { udayanaApp } from '#shared/models/app.model'
import { formatRupiah } from '#shared/utils/site'

/**
 * ViewModel bagian unduhan aplikasi Udayana Store.
 * Menentukan status tombol unduh berdasarkan ketersediaan tautan unduhan aplikasi.
 */
export function useAppViewModel() {
  const app = udayanaApp
  const { products, categories } = useCatalogViewModel()

  const downloadUrl = computed(() => app.download.url.trim())

  const isAvailable = computed(() => {
    return app.availability === 'available' && Boolean(downloadUrl.value)
  })

  const statusLabel = computed(() => isAvailable.value ? 'Tersedia Sekarang' : 'Segera Hadir')
  const downloadCaption = computed(() => isAvailable.value ? 'Unduh sekarang' : 'Segera hadir')
  const downloadTitle = computed(() => isAvailable.value ? app.download.label : app.name)
  const downloadMeta = computed(() => {
    if (!isAvailable.value) {
      return 'Google Play & App Store'
    }
    return `${app.download.platform} • ${app.download.fileSize} • ${app.download.source}`
  })
  const downloadAriaLabel = computed(() => {
    if (!isAvailable.value) {
      return `${app.name} segera hadir`
    }
    return `Unduh ${app.name} untuk ${app.download.platform} (${app.download.fileSize})`
  })

  /**
   * Gambar QR (data URL) untuk metode unduh alternatif lewat pindai kamera ponsel.
   * Digenerate langsung dari tautan unduh aplikasi agar selalu sinkron.
   */
  const downloadQrUrl = computed(() => {
    if (!isAvailable.value) {
      return ''
    }
    const svg = renderSVG(downloadUrl.value, {
      ecc: 'M',
      border: 2,
      blackColor: '#0b1f3f',
      whiteColor: '#ffffff'
    })
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
  })

  const previewProducts = computed(() => products.value.slice(0, 4).map(product => ({
    id: product.id,
    name: product.name,
    icon: product.icon,
    tileClass: product.tileClass,
    priceLabel: formatRupiah(product.price)
  })))

  const previewCategories = computed(() => categories.value.slice(0, 4).map(category => ({
    id: category.id,
    label: category.shortName,
    icon: category.icon
  })))

  return {
    app,
    isAvailable,
    statusLabel,
    downloadCaption,
    downloadTitle,
    downloadMeta,
    downloadAriaLabel,
    downloadUrl,
    downloadQrUrl,
    previewProducts,
    previewCategories
  }
}
