export interface SiteNavItem {
  label: string
  to: string
}

export interface OpeningHourRow {
  day: string
  hours: string
  closed?: boolean
}

export interface OpeningHoursSpec {
  days: string[]
  opens: string
  closes: string
}

export interface SiteConfig {
  name: string
  shortName: string
  legalName: string
  tagline: string
  description: string
  url: string
  logoPath: string
  phone: {
    display: string
    e164: string
    href: string
  }
  whatsapp: {
    number: string
    display: string
  }
  address: {
    street: string
    district: string
    locality: string
    region: string
    postalCode: string
    country: string
    full: string
    short: string
  }
  geo: {
    latitude: number
    longitude: number
  }
  maps: {
    placeId: string
    url: string
    directionsUrl: string
    embedUrl: string
  }
  hours: {
    display: OpeningHourRow[]
    schema: OpeningHoursSpec[]
    summary: string
    timezone: string
  }
  rating: {
    value: number
    count: number
    source: string
    sourceUrl: string
  }
  currency: string
  priceRange: string
  navItems: SiteNavItem[]
  seo: {
    title: string
    description: string
    keywords: string[]
    ogTitle: string
    ogDescription: string
    ogImage: {
      path: string
      width: number
      height: number
      alt: string
      type: string
    }
    locale: string
    language: string
    themeColor: string
    updatedAt: string
    priceValidUntil: string
  }
}

/**
 * Sumber data utama toko.
 * Informasi lokasi, telepon, jam buka, dan rating mengacu pada listing publik
 * "SEMBAKO UDAYANA" di Google Maps (diperiksa Desember 2026).
 * Ubah nilai di bawah ini jika data toko sudah berbeda.
 */
export const siteConfig: SiteConfig = {
  name: 'Toko Sembako Udayana',
  shortName: 'Sembako Udayana',
  legalName: 'Toko Sembako Udayana',
  tagline: 'Sembako lengkap, harga bersahabat untuk keluarga Bali.',
  description: 'Toko sembako keluarga di Denpasar Barat, Bali. Menyediakan beras, minyak goreng, gula, telur, tepung, bumbu dapur, minuman, dan perlengkapan rumah tangga dengan harga bersahabat.',
  url: 'https://tokoudayana.biz.id',
  logoPath: '/icon-512.png',
  phone: {
    display: '+62 812-3777-7748',
    e164: '+6281237777748',
    href: 'tel:+6281237777748'
  },
  whatsapp: {
    number: '6281237777748',
    display: '+62 812-3777-7748'
  },
  address: {
    street: 'Jl. P.B. Sudirman No. 57',
    district: 'Dauh Puri, Kec. Denpasar Barat',
    locality: 'Kota Denpasar',
    region: 'Bali',
    postalCode: '80113',
    country: 'ID',
    full: 'Jl. P.B. Sudirman No. 57, Dauh Puri, Kec. Denpasar Barat, Kota Denpasar, Bali 80113',
    short: 'Jl. P.B. Sudirman No. 57, Dauh Puri, Denpasar Barat'
  },
  geo: {
    latitude: -8.6644667,
    longitude: 115.2206271
  },
  maps: {
    placeId: 'ChIJrZotkpVB0i0RtI4UhulFcHA',
    url: 'https://www.google.com/maps/search/?api=1&query=SEMBAKO+UDAYANA&query_place_id=ChIJrZotkpVB0i0RtI4UhulFcHA',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=SEMBAKO+UDAYANA%2C+Jl.+P.B.+Sudirman+No.+57%2C+Denpasar&destination_place_id=ChIJrZotkpVB0i0RtI4UhulFcHA',
    embedUrl: 'https://www.google.com/maps?q=SEMBAKO%20UDAYANA%2C%20Jl.%20P.B.%20Sudirman%20No.%2057%2C%20Dauh%20Puri%2C%20Denpasar%20Barat%2C%20Bali%2080113&output=embed'
  },
  hours: {
    display: [
      { day: 'Senin–Jumat', hours: '09.00–15.30 WITA' },
      { day: 'Sabtu–Minggu', hours: 'Tutup', closed: true }
    ],
    schema: [
      {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '15:30'
      }
    ],
    summary: 'Senin–Jumat, 09.00–15.30 WITA',
    timezone: 'WITA'
  },
  rating: {
    value: 5.0,
    count: 6,
    source: 'Google Maps',
    sourceUrl: 'https://www.google.com/maps/search/?api=1&query=SEMBAKO+UDAYANA&query_place_id=ChIJrZotkpVB0i0RtI4UhulFcHA'
  },
  currency: 'IDR',
  priceRange: 'Rp',
  navItems: [
    { label: 'Beranda', to: '/#beranda' },
    { label: 'Produk', to: '/#produk' },
    { label: 'Paket', to: '/#paket' },
    { label: 'Aplikasi', to: '/#aplikasi' },
    { label: 'Keunggulan', to: '/#keunggulan' },
    { label: 'Cara Pesan', to: '/#cara-pesan' },
    { label: 'FAQ', to: '/#faq' },
    { label: 'Kontak', to: '/#kontak' }
  ],
  seo: {
    title: 'Toko Sembako Udayana Denpasar | Sembako Lengkap & Hemat',
    description: 'Landing page resmi Toko Sembako Udayana di Denpasar Barat, Bali. Lihat katalog sembako, paket hemat, estimasi harga, lokasi & jam buka. Belanja via WhatsApp atau kunjungi toko.',
    keywords: [
      'toko sembako udayana',
      'sembako denpasar',
      'toko sembako denpasar barat',
      'toko sembako bali',
      'sembako lengkap denpasar',
      'beras murah denpasar',
      'minyak goreng denpasar',
      'gula pasir denpasar',
      'telur ayam denpasar',
      'grosir sembako denpasar',
      'paket sembako bali',
      'kebutuhan dapur harian',
      'toko sembako dekat saya',
      'aplikasi udayana store',
      'udayana store',
      'info toko sembako denpasar',
      'sembako harga bersahabat',
      'toko kelontong denpasar'
    ],
    ogTitle: 'Toko Sembako Udayana — Sembako Lengkap di Denpasar, Bali',
    ogDescription: 'Katalog sembako, paket hemat, dan info lengkap Toko Sembako Udayana Denpasar. Cek lokasi, jam buka, dan aplikasi Udayana Store yang segera hadir.',
    ogImage: {
      path: '/images/og-cover.png',
      width: 1200,
      height: 630,
      alt: 'Toko Sembako Udayana — Sembako lengkap, harga bersahabat untuk keluarga Bali',
      type: 'image/png'
    },
    locale: 'id_ID',
    language: 'id-ID',
    themeColor: '#0b1f3f',
    updatedAt: '2026-12-19',
    priceValidUntil: '2027-12-31'
  }
}
