import type { ApiProductsResponse } from './product.model'

/**
 * Snapshot respons Udayana Market API (`GET /api/v1/products?page=1&page_size=100`)
 * yang diambil pada 19 Desember 2026.
 * Dipakai sebagai data cadangan bila API tidak dapat dihubungi saat build atau di browser.
 */
export const fallbackProductsResponse: ApiProductsResponse = {
  items: [
    {
      id: 17,
      name: 'Tes Produk',
      description: 'untuk uji testing',
      category: 'Bahan Pokok',
      need_type: 'daily_need',
      price_cents: 5000,
      stock: 100,
      image_url: '/api/v1/product-images/products-b78b1f953269a3348d4eba19542746f3.png',
      active: true
    },
    {
      id: 16,
      name: 'Le Minerale',
      description: 'minuman',
      category: 'Minuman',
      need_type: 'daily_need',
      price_cents: 400000,
      stock: 10,
      image_url: '/api/v1/product-images/products-013dc68a80c83ce615e5c6e8c0de87b9.jpg',
      active: true
    },
    {
      id: 15,
      name: 'Indomie Rendang',
      description: 'Indomie',
      category: 'Makanan',
      need_type: 'daily_essentials',
      price_cents: 400000,
      stock: 7,
      image_url: '/api/v1/product-images/products-4da458058326e0a9394a548d8f48b454.jpg',
      active: true
    },
    {
      id: 14,
      name: 'Coca Cola 250ml',
      description: 'Minuman',
      category: 'Bahan Pokok',
      need_type: 'daily_essentials',
      price_cents: 800000,
      stock: 9,
      image_url: '/api/v1/product-images/products-6f2f0e7d26e97a09d2282186b4bc405b.jpg',
      active: true
    },
    {
      id: 11,
      name: 'Aqua botol 1500ml',
      description: 'air Aqua',
      category: 'air mineral botol',
      need_type: 'daily_need',
      price_cents: 600000,
      stock: 40,
      image_url: '',
      active: true
    },
    {
      id: 10,
      name: 'air mineral AQUA',
      description: 'Aqua galon',
      category: 'air mineral kesehatan',
      need_type: 'daily_need',
      price_cents: 1900000,
      stock: 60,
      image_url: '',
      active: true
    },
    {
      id: 9,
      name: 'sikat gigi',
      description: 'perawatan diri',
      category: 'sikat gigi . kesehatan harian',
      need_type: 'daily_essentials',
      price_cents: 500000,
      stock: 50,
      image_url: '',
      active: true
    },
    {
      id: 8,
      name: 'Pepsodent',
      description: 'penyegar dan pembersih gigi',
      category: 'pasta gigi',
      need_type: 'daily_need',
      price_cents: 1000000,
      stock: 50,
      image_url: '',
      active: true
    },
    {
      id: 7,
      name: 'mie instan',
      description: 'siap saji.',
      category: 'seduh aja',
      need_type: 'daily_need',
      price_cents: 400000,
      stock: 150,
      image_url: '',
      active: true
    },
    {
      id: 4,
      name: 'Sabun mandi',
      description: 'Sabun mandi untuk kebutuhan harian.',
      category: 'Perawatan Diri',
      need_type: 'daily_essentials',
      price_cents: 700000,
      stock: 50,
      image_url: '',
      active: true
    },
    {
      id: 3,
      name: 'Telur ayam 1 kg',
      description: 'Telur segar pilihan.',
      category: 'Protein',
      need_type: 'daily_need',
      price_cents: 20000000,
      stock: 30,
      image_url: '',
      active: true
    },
    {
      id: 2,
      name: 'Minyak goreng 1 L',
      description: 'Minyak goreng untuk memasak sehari-hari.',
      category: 'Bahan Pokok',
      need_type: 'daily_need',
      price_cents: 1850000,
      stock: 40,
      image_url: '',
      active: true
    },
    {
      id: 1,
      name: 'Beras premium 5 kg',
      description: 'Beras pulen untuk kebutuhan keluarga.',
      category: 'Bahan Pokok',
      need_type: 'daily_need',
      price_cents: 750000,
      stock: 25,
      image_url: '',
      active: true
    }
  ],
  page: 1,
  page_size: 100,
  total: 13,
  total_pages: 1
}
