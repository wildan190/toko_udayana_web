import { udayanaApp } from '#shared/models/app.model'
import { faqs } from '#shared/models/content.model'
import { productPackages } from '#shared/models/product.model'
import { siteConfig } from '#shared/models/site.model'
import { loadCatalogWithFallback, resolveApiBaseUrl } from '#shared/utils/catalog'
import { formatNumber, formatRupiah, resolveSiteUrl } from '#shared/utils/site'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const siteUrl = resolveSiteUrl(config.public.siteUrl)
  const apiBaseUrl = resolveApiBaseUrl((config.public.apiBaseUrl as string | undefined) ?? '')
  const homeUrl = `${siteUrl}/`
  const privacyUrl = `${siteUrl}/kebijakan-privasi`
  const catalog = await loadCatalogWithFallback(apiBaseUrl)

  const lines = [
    `# ${siteConfig.name}`,
    '',
    `> ${siteConfig.tagline} Toko sembako keluarga di Denpasar Barat, Bali. Menyediakan beras, minyak goreng, gula, telur, tepung, bumbu dapur, minuman, dan perlengkapan rumah tangga.`,
    '',
    '## Informasi Toko',
    '',
    `- **Nama:** ${siteConfig.name} (listing Google Maps: SEMBAKO UDAYANA)`,
    `- **Alamat:** ${siteConfig.address.full}`,
    `- **Telepon / WhatsApp:** ${siteConfig.phone.display} (https://wa.me/${siteConfig.whatsapp.number})`,
    `- **Jam buka:** ${siteConfig.hours.summary}; Sabtu–Minggu dan hari libur nasional tutup.`,
    `- **Rating Google:** ${formatNumber(siteConfig.rating.value)}/5 dari ${siteConfig.rating.count} ulasan (${siteConfig.rating.source})`,
    `- **Google Maps:** ${siteConfig.maps.url}`,
    `- **Koordinat:** ${siteConfig.geo.latitude}, ${siteConfig.geo.longitude}`,
    `- **Area layanan:** Denpasar dan sekitarnya, Bali. Pengiriman dikonfirmasi via WhatsApp.`,
    `- **Mata uang:** Rupiah Indonesia (IDR)`,
    '',
    '## Halaman',
    '',
    `- [Beranda](${homeUrl}): landing page informasi toko — profil, kategori, katalog produk, paket sembako, aplikasi Udayana Store, keunggulan, cara belanja, ulasan Google, FAQ, kontak, dan peta lokasi.`,
    `- [Kebijakan Privasi](${privacyUrl}): penjelasan penanganan data di website, WhatsApp, dan Google Maps.`,
    '',
    '## Aplikasi Udayana Store',
    '',
    `- **Nama:** ${udayanaApp.name} — ${udayanaApp.tagline}`,
    `- **Status:** ${udayanaApp.availability === 'available' && udayanaApp.download.url ? 'Tersedia untuk diunduh' : 'Segera hadir (dalam tahap pengembangan)'}`,
    `- **Platform:** ${udayanaApp.download.platform} (${udayanaApp.download.fileName}, ${udayanaApp.download.fileSize})`,
    `- **Tautan unduhan:** ${udayanaApp.availability === 'available' && udayanaApp.download.url ? udayanaApp.download.url : 'belum tersedia'} (via ${udayanaApp.download.source})`,
    `- **Catatan:** ${udayanaApp.note}`,
    `- **Bagian aplikasi di beranda:** ${homeUrl}#aplikasi`,
    '',
    '## Kategori Produk',
    '',
    `Sumber katalog: Udayana Market API (${apiBaseUrl}/api/v1/products). Kategori di bawah adalah kategori tampilan yang dirapikan dari kategori API.`,
    '',
    ...catalog.categories.map(category => `- **${category.name}:** ${category.description}`),
    '',
    '## Katalog Produk (harga estimasi)',
    '',
    ...catalog.products.map((product) => {
      return `- [${product.name}](${homeUrl}#produk): ${formatRupiah(product.price)} — ${product.description} (${product.categoryName})`
    }),
    '',
    '## Paket Sembako',
    '',
    ...productPackages.map((productPackage) => {
      const priceLabel = `${productPackage.priceNote ? `${productPackage.priceNote} ` : ''}${formatRupiah(productPackage.price)}`
      const saving = productPackage.saving ? ` (${productPackage.saving})` : ''
      return `- **${productPackage.name}** — ${priceLabel}${saving}: ${productPackage.description} Isi: ${productPackage.items.join(', ')}.`
    }),
    '',
    '## Pertanyaan yang Sering Diajukan',
    '',
    ...faqs.flatMap(faq => [`### ${faq.label}`, '', faq.content, '']),
    '## Catatan Penting',
    '',
    '- Harga di atas adalah estimasi dan dapat berubah mengikuti harga pasar. Harga terbaru, ketersediaan stok, serta biaya pengiriman dikonfirmasi langsung oleh admin toko via WhatsApp.',
    '- Website ini hanya landing page informasi: tidak ada akun pengguna, keranjang belanja, pembayaran, atau transaksi online di website.',
    '- Pemesanan dan pembayaran dilakukan di luar website, yaitu melalui WhatsApp atau dengan mengunjungi toko langsung.',
    '- Aplikasi Udayana Store tersedia untuk Android (APK) melalui tautan Google Drive di bagian Aplikasi pada beranda; berkas aplikasi diunduh di luar website.',
    '- Informasi lokasi, telepon, jam buka, dan rating mengacu pada listing publik Google Maps yang diperiksa pada Desember 2026.',
    '- Website ini adalah halaman statis tanpa database pelanggan.',
    ''
  ]

  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8')

  return lines.join('\n')
})
