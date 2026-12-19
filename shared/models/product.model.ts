export interface ProductCategory {
  id: string
  name: string
  shortName: string
  description: string
  icon: string
  tileClass: string
}

export interface CategoryDefinition extends ProductCategory {
  /** Kata kunci (huruf kecil) untuk memetakan kategori mentah dari API ke kategori tampilan. */
  match: string[]
}

export interface ProductBadge {
  label: string
  class: string
}

export interface Product {
  id: string
  apiId: number
  name: string
  categoryId: string
  categoryName: string
  description: string
  price: number
  stock: number
  imageUrl: string
  needType: string
  icon: string
  tileClass: string
  badge?: ProductBadge
  keywords: string[]
}

/** Bentuk data mentah dari Udayana Market API (`GET /api/v1/products`). */
export interface ApiProduct {
  id: number
  name: string
  description: string
  category: string
  need_type: string
  price_cents: number
  stock: number
  image_url: string
  active: boolean
}

export interface ApiProductsResponse {
  items: ApiProduct[]
  page: number
  page_size: number
  total: number
  total_pages: number
}

export interface CatalogData {
  products: Product[]
  categories: ProductCategory[]
}

export interface ProductPackage {
  id: string
  name: string
  description: string
  price: number
  priceNote?: string
  saving?: string
  featured?: boolean
  icon: string
  iconClass: string
  items: string[]
  ctaLabel: string
}

/**
 * Definisi kategori tampilan landing page.
 * Kategori mentah dari API (yang bervariasi, mis. "air mineral botol",
 * "sikat gigi . kesehatan harian") dipetakan ke salah satu definisi di bawah
 * berdasarkan kata kunci `match`. Hanya kategori yang memiliki produk yang ditampilkan.
 */
export const categoryDefinitions: CategoryDefinition[] = [
  {
    id: 'bahan-pokok',
    name: 'Bahan Pokok',
    shortName: 'Bahan Pokok',
    description: 'Beras, minyak goreng, gula, dan stok dapur utama.',
    icon: 'i-lucide-wheat',
    tileClass: 'from-primary-100 to-primary-50 text-primary-700',
    match: ['bahan pokok', 'sembako', 'beras', 'minyak', 'gula', 'tepung']
  },
  {
    id: 'protein',
    name: 'Telur & Protein',
    shortName: 'Protein',
    description: 'Telur dan sumber protein segar untuk lauk sehari-hari.',
    icon: 'i-lucide-egg',
    tileClass: 'from-secondary-50 to-primary-100 text-secondary-700',
    match: ['protein', 'telur', 'daging', 'ikan', 'ayam']
  },
  {
    id: 'minuman',
    name: 'Minuman & Air Mineral',
    shortName: 'Minuman',
    description: 'Air mineral, minuman kemasan, dan teman makan sehari-hari.',
    icon: 'i-lucide-cup-soda',
    tileClass: 'from-primary-50 to-primary-100 text-primary-700',
    match: ['minuman', 'air mineral', 'mineral', 'air']
  },
  {
    id: 'makanan',
    name: 'Makanan & Instan',
    shortName: 'Makanan',
    description: 'Mie instan, makanan siap saji, dan camilan.',
    icon: 'i-lucide-utensils',
    tileClass: 'from-secondary-100 to-primary-50 text-secondary-700',
    match: ['makanan', 'seduh', 'instan', 'mie', 'snack', 'camilan']
  },
  {
    id: 'perawatan-diri',
    name: 'Perawatan Diri',
    shortName: 'Perawatan',
    description: 'Sabun, pasta gigi, dan kebutuhan kebersihan diri.',
    icon: 'i-lucide-sparkles',
    tileClass: 'from-primary-100 to-white text-primary-800',
    match: ['perawatan diri', 'sikat gigi', 'pasta gigi', 'sabun', 'kebersihan', 'gigi']
  },
  {
    id: 'rumah-tangga',
    name: 'Perlengkapan Rumah',
    shortName: 'Rumah Tangga',
    description: 'Kebutuhan kebersihan dan rumah tangga sehari-hari.',
    icon: 'i-lucide-brush-cleaning',
    tileClass: 'from-secondary-50 to-primary-50 text-secondary-800',
    match: ['rumah tangga', 'perlengkapan', 'cuci', 'tisu', 'deterjen', 'pel']
  }
]

/** Kategori cadangan untuk kategori API yang belum dikenali. */
export const fallbackCategory: ProductCategory = {
  id: 'lainnya',
  name: 'Lainnya',
  shortName: 'Lainnya',
  description: 'Produk kebutuhan harian lainnya.',
  icon: 'i-lucide-package',
  tileClass: 'from-primary-50 to-white text-primary-700'
}

/**
 * Paket sembako adalah bundling promosi (bukan data API).
 * Harga paket adalah estimasi; perbarui sesuai kebijakan toko.
 */
export const productPackages: ProductPackage[] = [
  {
    id: 'paket-harian',
    name: 'Paket Harian',
    description: 'Stok dasar untuk kebutuhan dapur beberapa hari.',
    price: 105000,
    icon: 'i-lucide-shopping-basket',
    iconClass: 'bg-primary-100 text-primary-700',
    items: [
      'Beras premium 5 kg',
      'Minyak goreng 1 L',
      'Gula pasir 1 kg'
    ],
    ctaLabel: 'Pesan Paket Harian'
  },
  {
    id: 'paket-keluarga',
    name: 'Paket Keluarga',
    description: 'Pilihan paling lengkap untuk stok dapur keluarga.',
    price: 209000,
    saving: 'Hemat Rp14.000 dari harga satuan',
    featured: true,
    icon: 'i-lucide-users',
    iconClass: 'bg-primary-100 text-primary-700',
    items: [
      'Beras premium 5 kg',
      'Minyak goreng 2 L',
      'Gula pasir 1 kg',
      'Telur ayam 1 kg',
      'Tepung terigu 1 kg',
      'Air mineral 600 ml (1 dus)'
    ],
    ctaLabel: 'Pesan Paket Keluarga'
  },
  {
    id: 'paket-usaha',
    name: 'Paket Usaha',
    description: 'Stok borongan untuk warung, kos, atau acara.',
    price: 749000,
    priceNote: 'Mulai dari',
    icon: 'i-lucide-store',
    iconClass: 'bg-secondary-100 text-secondary-700',
    items: [
      'Beras medium 25 kg',
      'Minyak goreng 5 L',
      'Gula pasir 5 kg',
      'Telur ayam 1 kg',
      'Mie instan (1 dus)'
    ],
    ctaLabel: 'Konsultasi Paket Usaha'
  }
]
