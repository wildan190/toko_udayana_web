import type {
  ApiProduct,
  ApiProductsResponse,
  CatalogData,
  Product,
  ProductBadge,
  ProductCategory
} from '../models/product.model'
import { categoryDefinitions, fallbackCategory } from '../models/product.model'
import { fallbackProductsResponse } from '../models/product-fallback'

export const DEFAULT_API_BASE_URL = 'https://api-phoestore.phoenixtech.web.id'

const PRODUCT_PAGE_SIZE = 100
const MAX_PAGES = 20
const REQUEST_TIMEOUT_MS = 10000

/**
 * Menormalkan base URL Udayana Market API dari runtime config / environment.
 */
export function resolveApiBaseUrl(value?: string | null): string {
  const raw = value?.trim() || DEFAULT_API_BASE_URL
  return raw.replace(/\/+$/, '')
}

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
}

function resolveCategory(categoryId: string): ProductCategory {
  return categoryDefinitions.find(category => category.id === categoryId) ?? fallbackCategory
}

interface ProductCategoryRule {
  categoryId: string
  keywords: string[]
}

/** Aturan kategori berdasarkan nama produk untuk merapikan kategori API yang tidak konsisten. */
const PRODUCT_CATEGORY_RULES: ProductCategoryRule[] = [
  {
    categoryId: 'perawatan-diri',
    keywords: ['sabun', 'shampo', 'sikat gigi', 'pasta gigi', 'pepsodent', 'odol', 'deodoran', 'perawatan diri']
  },
  {
    categoryId: 'minuman',
    keywords: ['aqua', 'minerale', 'le minerale', 'air mineral', 'coca cola', 'cola', 'fanta', 'sprite', 'teh', 'kopi', 'jus', 'susu', 'minuman']
  },
  {
    categoryId: 'makanan',
    keywords: ['indomie', 'mie', 'rendang', 'snack', 'camilan', 'biskuit', 'makanan']
  },
  {
    categoryId: 'protein',
    keywords: ['telur', 'daging', 'ikan', 'ayam', 'protein']
  },
  {
    categoryId: 'bahan-pokok',
    keywords: ['beras', 'minyak', 'gula', 'tepung', 'sembako']
  },
  {
    categoryId: 'rumah-tangga',
    keywords: ['deterjen', 'tisu', 'pel', 'sapu', 'pembersih', 'rumah tangga']
  }
]

function matchesKeyword(normalizedText: string, keyword: string): boolean {
  return ` ${normalizedText} `.includes(` ${keyword} `)
}

/**
 * Memetakan kategori mentah dari API ke kategori tampilan landing page.
 * Nama produk diprioritaskan untuk merapikan kategori API yang tidak konsisten
 * (mis. "Coca Cola 250ml" tercatat di kategori "Bahan Pokok").
 */
export function resolveCategoryId(rawCategory: string, productName = ''): string {
  const normalizedName = normalizeText(productName)
  if (normalizedName) {
    const nameRule = PRODUCT_CATEGORY_RULES.find((rule) => {
      return rule.keywords.some(keyword => matchesKeyword(normalizedName, keyword))
    })
    if (nameRule) {
      return nameRule.categoryId
    }
  }

  const normalized = normalizeText(rawCategory)
  const found = categoryDefinitions.find((definition) => {
    return definition.match.some(keyword => normalized.includes(keyword))
  })

  return found?.id ?? fallbackCategory.id
}

export function resolveProductImageUrl(apiBaseUrl: string, imageUrl?: string | null): string {
  const raw = imageUrl?.trim()
  if (!raw) {
    return ''
  }

  if (/^https?:\/\//i.test(raw)) {
    return raw
  }

  return `${resolveApiBaseUrl(apiBaseUrl)}/${raw.replace(/^\/+/, '')}`
}

interface ProductIconRule {
  keywords: string[]
  icon: string
}

const PRODUCT_ICON_RULES: ProductIconRule[] = [
  { keywords: ['beras'], icon: 'i-lucide-wheat' },
  { keywords: ['minyak'], icon: 'i-lucide-droplets' },
  { keywords: ['telur'], icon: 'i-lucide-egg' },
  { keywords: ['aqua', 'minerale', 'air mineral', 'botol', 'galon'], icon: 'i-lucide-glass-water' },
  { keywords: ['cola', 'soda', 'teh', 'kopi', 'minuman'], icon: 'i-lucide-cup-soda' },
  { keywords: ['indomie', 'mie', 'rendang', 'instan'], icon: 'i-lucide-soup' },
  { keywords: ['sikat gigi', 'pasta gigi', 'pepsodent', 'gigi'], icon: 'i-lucide-smile' },
  { keywords: ['sabun', 'mandi', 'shampo', 'perawatan'], icon: 'i-lucide-bath' }
]

function resolveProductIcon(name: string, fallbackIcon: string): string {
  const normalized = normalizeText(name)
  const rule = PRODUCT_ICON_RULES.find(item => item.keywords.some(keyword => normalized.includes(keyword)))
  return rule?.icon ?? fallbackIcon
}

function resolveStockBadge(stock: number): ProductBadge | undefined {
  if (stock <= 0) {
    return { label: 'Stok Habis', class: 'bg-error-100 text-error-800' }
  }

  if (stock <= 10) {
    return { label: 'Stok Terbatas', class: 'bg-warning-100 text-warning-800' }
  }

  return undefined
}

function buildKeywords(item: ApiProduct, categoryName: string): string[] {
  const words = normalizeText(`${item.name} ${item.description}`)
    .split(' ')
    .filter(word => word.length >= 3)

  return [...new Set([categoryName.toLowerCase(), ...words])]
}

/**
 * Produk aktif dari API yang layak ditampilkan di landing page.
 * Entri uji coba (mis. "Tes Produk" / "untuk uji testing") ikut tersaring
 * agar tidak tampil di halaman publik.
 */
export function isVisibleApiProduct(item: ApiProduct): boolean {
  if (!item || item.active === false || typeof item.name !== 'string' || !item.name.trim()) {
    return false
  }

  const priceCents = Number(item.price_cents)
  if (!Number.isFinite(priceCents) || priceCents < 0) {
    return false
  }

  const name = item.name.trim().toLowerCase()
  const description = (item.description ?? '').toLowerCase()

  if (/^(tes|test)\b/.test(name) || /\buji testing\b|\btesting\b/.test(description)) {
    return false
  }

  return true
}

/**
 * Mengubah produk mentah API menjadi model tampilan landing page.
 * `price_cents` pada API dalam satuan sen rupiah, sehingga dibagi 100.
 */
export function mapApiProduct(item: ApiProduct, apiBaseUrl: string): Product {
  const name = item.name.trim()
  const category = resolveCategory(resolveCategoryId(item.category ?? '', name))
  const stock = Math.max(0, Math.floor(Number(item.stock) || 0))
  const price = Math.round(Math.max(0, Number(item.price_cents) || 0) / 100)
  const description = (item.description ?? '').trim() || category.description

  return {
    id: `api-${item.id}`,
    apiId: Number(item.id),
    name,
    categoryId: category.id,
    categoryName: category.name,
    description,
    price,
    stock,
    imageUrl: resolveProductImageUrl(apiBaseUrl, item.image_url),
    needType: item.need_type ?? '',
    icon: resolveProductIcon(name, category.icon),
    tileClass: category.tileClass,
    badge: resolveStockBadge(stock),
    keywords: buildKeywords(item, category.name)
  }
}

/**
 * Menyusun katalog (produk + kategori aktif) dari respons API.
 * Kategori hanya ditampilkan jika memiliki minimal satu produk.
 */
export function buildCatalog(response: ApiProductsResponse, apiBaseUrl?: string | null): CatalogData {
  const baseUrl = resolveApiBaseUrl(apiBaseUrl)
  const items = Array.isArray(response?.items) ? response.items : []
  const products = items
    .filter(isVisibleApiProduct)
    .map(item => mapApiProduct(item, baseUrl))

  const usedCategoryIds = new Set(products.map(product => product.categoryId))
  const definitions: ProductCategory[] = [...categoryDefinitions, fallbackCategory]
  const categories = definitions
    .filter(category => usedCategoryIds.has(category.id))
    .map((category): ProductCategory => ({
      id: category.id,
      name: category.name,
      shortName: category.shortName,
      description: category.description,
      icon: category.icon,
      tileClass: category.tileClass
    }))

  return { products, categories }
}

async function fetchProductsPage(url: string): Promise<ApiProductsResponse> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: controller.signal
    })

    if (!response.ok) {
      throw new Error(`Udayana API error ${response.status}`)
    }

    return await response.json() as ApiProductsResponse
  } finally {
    clearTimeout(timer)
  }
}

/**
 * Mengambil seluruh produk aktif dari `GET /api/v1/products` (mengikuti pagination).
 */
export async function fetchProductsFromApi(apiBaseUrl?: string | null): Promise<ApiProductsResponse> {
  const baseUrl = resolveApiBaseUrl(apiBaseUrl)
  const items: ApiProduct[] = []
  let page = 1
  let totalPages: number
  let total: number

  do {
    const query = new URLSearchParams({
      page: String(page),
      page_size: String(PRODUCT_PAGE_SIZE)
    })
    const payload = await fetchProductsPage(`${baseUrl}/api/v1/products?${query.toString()}`)

    if (!payload || !Array.isArray(payload.items)) {
      throw new Error('Udayana API: format respons tidak dikenali')
    }

    items.push(...payload.items)
    totalPages = Math.max(1, Math.floor(Number(payload.total_pages) || 1))
    total = Math.max(items.length, Math.floor(Number(payload.total) || 0))
    page += 1
  } while (page <= totalPages && page <= MAX_PAGES)

  return {
    items,
    page: 1,
    page_size: PRODUCT_PAGE_SIZE,
    total,
    total_pages: totalPages
  }
}

export async function fetchCatalog(apiBaseUrl?: string | null): Promise<CatalogData> {
  const baseUrl = resolveApiBaseUrl(apiBaseUrl)
  const response = await fetchProductsFromApi(baseUrl)
  return buildCatalog(response, baseUrl)
}

/**
 * Mengambil katalog dari API; bila gagal, pakai snapshot cadangan.
 */
export async function loadCatalogWithFallback(apiBaseUrl?: string | null): Promise<CatalogData> {
  const baseUrl = resolveApiBaseUrl(apiBaseUrl)

  try {
    return await fetchCatalog(baseUrl)
  } catch (error) {
    console.warn('[Udayana] Gagal memuat katalog dari API; memakai data cadangan.', error)
    return buildCatalog(fallbackProductsResponse, baseUrl)
  }
}
