import type { CatalogData } from '#shared/models/product.model'
import { fallbackProductsResponse } from '#shared/models/product-fallback'
import { buildCatalog, fetchCatalog, resolveApiBaseUrl } from '#shared/utils/catalog'

type CatalogSource = 'api' | 'fallback'

interface CatalogState extends CatalogData {
  source: CatalogSource
}

const CATALOG_KEY = 'udayana:catalog'
const REFRESH_KEY = 'udayana:catalog-refreshed'

/**
 * ViewModel katalog produk dari Udayana Market API.
 * - Saat build/prerender: produk diambil dari API dan di-embed ke HTML statis.
 * - Di browser: data disegarkan sekali dari API agar katalog mengikuti data terbaru.
 * - Bila API gagal dihubungi: memakai snapshot cadangan di product-fallback.ts.
 */
export function useCatalogViewModel() {
  const runtimeConfig = useRuntimeConfig()
  const configuredApiBaseUrl = runtimeConfig.public.apiBaseUrl as string | undefined
  const apiBaseUrl = computed(() => resolveApiBaseUrl(configuredApiBaseUrl))

  function createFallbackState(): CatalogState {
    return {
      ...buildCatalog(fallbackProductsResponse, apiBaseUrl.value),
      source: 'fallback'
    }
  }

  const { data: catalog } = useAsyncData<CatalogState>(CATALOG_KEY, async () => {
    try {
      const live = await fetchCatalog(apiBaseUrl.value)
      return { ...live, source: 'api' }
    } catch (error) {
      console.warn('[Udayana] Gagal memuat katalog dari API saat render awal; memakai data cadangan.', error)
      return createFallbackState()
    }
  }, {
    default: createFallbackState
  })

  if (import.meta.client) {
    const refreshStarted = useState<boolean>(REFRESH_KEY, () => false)

    onMounted(async () => {
      if (refreshStarted.value) {
        return
      }

      refreshStarted.value = true

      try {
        const live = await fetchCatalog(apiBaseUrl.value)
        if (catalog.value) {
          catalog.value = { ...live, source: 'api' }
        }
      } catch {
        // Penyegaran bersifat opsional: pertahankan data yang sudah tampil.
      }
    })
  }

  const products = computed(() => catalog.value?.products ?? [])
  const categories = computed(() => catalog.value?.categories ?? [])

  function getCategoryName(categoryId: string): string {
    return categories.value.find(category => category.id === categoryId)?.name ?? 'Sembako'
  }

  return {
    catalog,
    products,
    categories,
    apiBaseUrl,
    getCategoryName
  }
}
