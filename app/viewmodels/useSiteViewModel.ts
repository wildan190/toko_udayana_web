import { siteConfig } from '#shared/models/site.model'
import { absoluteUrl, buildGeneralWhatsAppMessage, buildWhatsAppUrl, formatNumber, resolveSiteUrl } from '#shared/utils/site'

/**
 * ViewModel informasi toko yang dipakai lintas halaman
 * (header, footer, tombol WhatsApp, dan data kontak).
 */
export function useSiteViewModel() {
  const runtimeConfig = useRuntimeConfig()

  const siteUrl = computed(() => resolveSiteUrl(runtimeConfig.public.siteUrl))
  const generalWhatsAppUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage())
  const ratingLabel = formatNumber(siteConfig.rating.value)
  const currentYear = new Date().getFullYear()

  function toAbsoluteUrl(path: string): string {
    return absoluteUrl(siteUrl.value, path)
  }

  return {
    site: siteConfig,
    siteUrl,
    generalWhatsAppUrl,
    ratingLabel,
    currentYear,
    toAbsoluteUrl
  }
}
