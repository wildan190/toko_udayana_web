export type AppAvailability = 'coming-soon' | 'available'

export interface AppFeature {
  title: string
  description: string
  icon: string
  tileClass: string
}

export interface AppDownload {
  /** Tautan unduhan langsung aplikasi (mis. Google Drive). Kosongkan untuk status "segera hadir". */
  url: string
  label: string
  platform: string
  fileName: string
  fileSize: string
  source: string
}

export interface StoreAppConfig {
  name: string
  tagline: string
  description: string
  availability: AppAvailability
  note: string
  features: AppFeature[]
  download: AppDownload
}

/**
 * Konfigurasi unduhan aplikasi Udayana Store.
 * Ubah `availability` menjadi 'available' dan isi `download.url` untuk mengaktifkan tombol unduh.
 * Saat ini berkas yang tersedia adalah APK Android (arm64-v8a) yang di-host di Google Drive.
 */
export const udayanaApp: StoreAppConfig = {
  name: 'Udayana Store',
  tagline: 'Toko sembako di genggaman',
  description: 'Aplikasi resmi Toko Sembako Udayana sudah bisa diunduh. Lihat katalog sembako, cek harga, dan hubungi toko langsung dari ponsel — praktis untuk kebutuhan dapur sehari-hari.',
  availability: 'available',
  note: 'Tersedia untuk perangkat Android (APK) melalui Google Drive. Saat memasang, izinkan pemasangan dari sumber ini jika diminta.',
  features: [
    {
      title: 'Katalog di Genggaman',
      description: 'Lihat produk sembako pilihan beserta estimasi harganya kapan saja.',
      icon: 'i-lucide-smartphone',
      tileClass: 'bg-primary-400/15 text-primary-200'
    },
    {
      title: 'Pesan Lebih Cepat',
      description: 'Kirim kebutuhan dapur Anda ke admin toko tanpa perlu mengetik ulang.',
      icon: 'i-lucide-zap',
      tileClass: 'bg-white/10 text-primary-100'
    },
    {
      title: 'Info Stok & Promo',
      description: 'Dapatkan kabar stok terbaru dan paket hemat langsung di ponsel.',
      icon: 'i-lucide-bell-ring',
      tileClass: 'bg-primary-400/15 text-primary-200'
    },
    {
      title: 'Riwayat Belanja',
      description: 'Simpan daftar belanjaan rutin agar bulan depan tinggal pesan lagi.',
      icon: 'i-lucide-history',
      tileClass: 'bg-white/10 text-primary-100'
    }
  ],
  download: {
    url: 'https://drive.usercontent.google.com/download?id=1j1oDdifx9dlLrLQfnCabVuL_4O96kr2_&export=download&confirm=t&uuid=86a91b9a-5dd7-466a-99cf-78e29582f6a7&at=AHZVoIOh9GUj64TZSANGrRVS-PpT%3A1797686415009',
    label: 'Unduh Udayana Store',
    platform: 'APK Android',
    fileName: 'app-arm64-v8a-release.apk',
    fileSize: '±20 MB',
    source: 'Google Drive'
  }
}
