const ALL_CATEGORY = 'semua'
const INITIAL_VISIBLE_COUNT = 8

/**
 * ViewModel katalog produk: pencarian, filter kategori,
 * dan pagination "tampilkan semua" (hanya tampilan, tanpa transaksi).
 * Sumber produk: Udayana Market API lewat useCatalogViewModel.
 */
export function useProductsViewModel() {
  const { products, categories, getCategoryName } = useCatalogViewModel()
  const activeCategory = useState<string>('udayana:catalog-category', () => ALL_CATEGORY)
  const searchQuery = useState<string>('udayana:catalog-search', () => '')
  const showAll = ref(false)

  const categoryOptions = computed(() => [
    { id: ALL_CATEGORY, label: 'Semua', icon: 'i-lucide-layout-grid' },
    ...categories.value.map(category => ({
      id: category.id,
      label: category.shortName,
      icon: category.icon
    }))
  ])

  const normalizedQuery = computed(() => searchQuery.value.trim().toLowerCase())

  const hasActiveFilter = computed(() => {
    return normalizedQuery.value.length > 0 || activeCategory.value !== ALL_CATEGORY
  })

  const filteredProducts = computed(() => {
    return products.value.filter((product) => {
      const matchesCategory = activeCategory.value === ALL_CATEGORY || product.categoryId === activeCategory.value
      if (!matchesCategory) {
        return false
      }

      if (!normalizedQuery.value) {
        return true
      }

      const haystack = [
        product.name,
        product.description,
        getCategoryName(product.categoryId),
        ...product.keywords
      ].join(' ').toLowerCase()

      return normalizedQuery.value.split(/\s+/).every(term => haystack.includes(term))
    })
  })

  const visibleProducts = computed(() => {
    if (showAll.value || hasActiveFilter.value) {
      return filteredProducts.value
    }

    return filteredProducts.value.slice(0, INITIAL_VISIBLE_COUNT)
  })

  const hasMore = computed(() => visibleProducts.value.length < filteredProducts.value.length)

  watch([activeCategory, searchQuery], () => {
    showAll.value = false
  })

  // Jika kategori aktif hilang setelah data API disegarkan, kembali ke "Semua".
  watch(categories, (list) => {
    if (activeCategory.value !== ALL_CATEGORY && !list.some(category => category.id === activeCategory.value)) {
      activeCategory.value = ALL_CATEGORY
    }
  })

  function selectCategory(categoryId: string) {
    activeCategory.value = categoryId
    showAll.value = false
  }

  function resetFilters() {
    activeCategory.value = ALL_CATEGORY
    searchQuery.value = ''
    showAll.value = false
  }

  function showAllProducts() {
    showAll.value = true
  }

  return {
    products,
    activeCategory,
    searchQuery,
    categoryOptions,
    filteredProducts,
    visibleProducts,
    hasMore,
    hasActiveFilter,
    resultCount: computed(() => filteredProducts.value.length),
    totalCount: computed(() => products.value.length),
    selectCategory,
    resetFilters,
    showAllProducts,
    getCategoryName
  }
}
