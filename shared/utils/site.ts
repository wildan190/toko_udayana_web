import type { Product, ProductPackage } from '../models/product.model'
import { siteConfig } from '../models/site.model'

export interface ContactMessagePayload {
  name: string
  phone?: string
  message: string
}

/**
 * Menormalkan URL situs dari runtime config / environment.
 */
export function resolveSiteUrl(value?: string | null): string {
  const raw = value?.trim() || siteConfig.url
  return raw.replace(/\/+$/, '')
}

export function absoluteUrl(siteUrl: string, path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return `${resolveSiteUrl(siteUrl)}${normalizedPath}`
}

/**
 * Format rupiah deterministik agar hasil SSR dan klien selalu sama.
 */
export function formatRupiah(amount: number): string {
  const rounded = Math.round(amount)
  const sign = rounded < 0 ? '-' : ''
  const digits = Math.abs(rounded).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return `${sign}Rp${digits}`
}

export function formatNumber(value: number, fractionDigits = 1): string {
  return value.toFixed(fractionDigits).replace('.', ',')
}

const INDONESIAN_MONTHS = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember'
]

/**
 * Format tanggal ISO (YYYY-MM-DD) menjadi "19 Desember 2026" secara deterministik.
 */
export function formatDateId(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number)

  if (!year || !month || !day || month < 1 || month > 12) {
    return isoDate
  }

  return `${day} ${INDONESIAN_MONTHS[month - 1]} ${year}`
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`
}

export function buildGeneralWhatsAppMessage(): string {
  return `Halo ${siteConfig.name}, saya ingin bertanya tentang produk sembako yang tersedia. Mohon informasi stok dan harganya. Terima kasih.`
}

export function buildProductInquiryMessage(product: Product): string {
  return [
    `Halo ${siteConfig.name}, saya ingin bertanya tentang ${product.name} (${formatRupiah(product.price)}).`,
    '',
    'Apakah stoknya tersedia? Terima kasih.'
  ].join('\n')
}

export function buildPackageMessage(productPackage: ProductPackage): string {
  const priceLabel = `${productPackage.priceNote ? `${productPackage.priceNote} ` : ''}${formatRupiah(productPackage.price)}`

  return [
    `Halo ${siteConfig.name}, saya tertarik dengan ${productPackage.name} (${priceLabel}).`,
    '',
    'Isi paket:',
    ...productPackage.items.map(item => `- ${item}`),
    '',
    'Mohon info ketersediaan stok dan apakah isi paket dapat disesuaikan. Terima kasih.'
  ].join('\n')
}

export function buildContactMessage(payload: ContactMessagePayload): string {
  const lines = [
    `Halo ${siteConfig.name}, saya ingin bertanya.`,
    '',
    `Nama: ${payload.name.trim()}`,
    ...(payload.phone?.trim() ? [`No. WhatsApp: ${payload.phone.trim()}`] : []),
    `Pesan: ${payload.message.trim()}`,
    '',
    'Terima kasih.'
  ]

  return lines.join('\n')
}
