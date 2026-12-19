import { productPackages } from '#shared/models/product.model'
import { buildPackageMessage, buildWhatsAppUrl, formatRupiah } from '#shared/utils/site'

/**
 * ViewModel paket hemat: menggabungkan data paket dengan label harga
 * dan tautan WhatsApp yang sudah terisi pesan.
 */
export function usePackagesViewModel() {
  const packages = productPackages.map(productPackage => ({
    ...productPackage,
    priceLabel: formatRupiah(productPackage.price),
    whatsappUrl: buildWhatsAppUrl(buildPackageMessage(productPackage))
  }))

  return { packages }
}
