export interface HeroHighlight {
  icon: string
  label: string
}

export interface Feature {
  title: string
  description: string
  icon: string
  tileClass: string
}

export interface OrderStep {
  step: string
  title: string
  description: string
  icon: string
}

export interface Testimonial {
  quote: string
  author: string
  detail: string
  rating: number
}

export interface FaqItem {
  label: string
  content: string
}

export interface PrivacySection {
  id: string
  title: string
  icon: string
  paragraphs: string[]
  list?: string[]
}

export const heroHighlights: HeroHighlight[] = [
  { icon: 'i-lucide-badge-check', label: 'Produk lengkap & berkualitas' },
  { icon: 'i-lucide-wallet', label: 'Harga bersahabat' },
  { icon: 'i-lucide-message-circle', label: 'Pesan mudah via WhatsApp' }
]

export const features: Feature[] = [
  {
    title: 'Harga Bersahabat',
    description: 'Pilihan kebutuhan harian dengan harga yang ramah di kantong, untuk keluarga maupun usaha kecil.',
    icon: 'i-lucide-hand-coins',
    tileClass: 'bg-primary-50 text-primary-700'
  },
  {
    title: 'Produk Lengkap',
    description: 'Dari beras, minyak, gula, telur, bumbu dapur, hingga perlengkapan rumah — cari sekali di satu tempat.',
    icon: 'i-lucide-boxes',
    tileClass: 'bg-secondary-50 text-secondary-700'
  },
  {
    title: 'Eceran & Borongan',
    description: 'Belanja satuan untuk keluarga atau jumlah banyak untuk warung, kos, acara, dan kebutuhan usaha.',
    icon: 'i-lucide-scale',
    tileClass: 'bg-primary-100 text-primary-800'
  },
  {
    title: 'Konsultasi Mudah',
    description: 'Cek katalog di website, lalu tanyakan stok dan harga terbaru langsung ke admin toko via WhatsApp.',
    icon: 'i-lucide-message-circle',
    tileClass: 'bg-secondary-100 text-secondary-800'
  },
  {
    title: 'Pelayanan Ramah',
    description: 'Tim toko siap membantu merekomendasikan produk dan mengecek ketersediaan stok sebelum Anda datang.',
    icon: 'i-lucide-heart-handshake',
    tileClass: 'bg-primary-50 text-secondary-700'
  },
  {
    title: 'Lokasi Mudah Dijangkau',
    description: 'Berada di Jl. P.B. Sudirman, Dauh Puri, Denpasar Barat — dekat dengan pusat kota Denpasar.',
    icon: 'i-lucide-map-pin',
    tileClass: 'bg-secondary-50 text-primary-700'
  }
]

export const orderSteps: OrderStep[] = [
  {
    step: '01',
    title: 'Lihat Katalog di Website',
    description: 'Telusuri produk dan estimasi harga untuk menyusun daftar kebutuhan harian Anda. Tidak perlu membuat akun.',
    icon: 'i-lucide-list-plus'
  },
  {
    step: '02',
    title: 'Hubungi Toko via WhatsApp',
    description: 'Tanyakan stok dan harga terbaru, atau kirim daftar belanja Anda langsung ke admin toko melalui WhatsApp.',
    icon: 'i-lucide-send'
  },
  {
    step: '03',
    title: 'Konfirmasi Stok & Total',
    description: 'Admin toko mengecek ketersediaan, harga terbaru, serta opsi pengambilan atau pengiriman untuk Anda.',
    icon: 'i-lucide-clipboard-check'
  },
  {
    step: '04',
    title: 'Ambil di Toko atau Terima Pesanan',
    description: 'Ambil langsung di Jl. P.B. Sudirman atau atur pengiriman area Denpasar sesuai kesepakatan dengan toko.',
    icon: 'i-lucide-package-check'
  }
]

/**
 * Ringkasan ulasan pembeli dari listing Google Maps "SEMBAKO UDAYANA".
 */
export const testimonials: Testimonial[] = [
  {
    quote: 'Kualitas berasnya bagus dan rasanya enak. Cocok untuk kebutuhan harian keluarga.',
    author: 'Pembeli di Google Maps',
    detail: 'Ulasan Google Maps',
    rating: 5
  },
  {
    quote: 'Terima kasih, pengirimannya tepat waktu dan barang sampai dengan selamat.',
    author: 'Pembeli di Google Maps',
    detail: 'Ulasan Google Maps',
    rating: 5
  },
  {
    quote: 'Beras dan air mineralnya berkualitas, harganya sangat terjangkau.',
    author: 'Pembeli di Google Maps',
    detail: 'Ulasan Google Maps',
    rating: 5
  }
]

export const faqs: FaqItem[] = [
  {
    label: 'Di mana lokasi Toko Sembako Udayana?',
    content: 'Toko berada di Jl. P.B. Sudirman No. 57, Dauh Puri, Kec. Denpasar Barat, Kota Denpasar, Bali 80113. Anda dapat membuka rute langsung melalui tautan Google Maps di bagian Kontak.'
  },
  {
    label: 'Kapan jam buka toko?',
    content: 'Toko buka setiap Senin–Jumat pukul 09.00–15.30 WITA. Pada Sabtu, Minggu, dan hari libur nasional toko tutup. Untuk memastikan jadwal sebelum berkunjung, silakan hubungi kami via WhatsApp.'
  },
  {
    label: 'Apakah menerima pesanan dalam jumlah banyak?',
    content: 'Ya. Untuk kebutuhan warung, kos, acara, atau pembelian borongan, kirim daftar kebutuhan Anda melalui WhatsApp. Kami akan mengecek ketersediaan stok dan memberikan informasi harga terbaik.'
  },
  {
    label: 'Apakah bisa memesan atau membayar di website ini?',
    content: 'Tidak. Website ini hanya halaman informasi (landing page) yang menampilkan profil toko, katalog, dan estimasi harga. Tidak ada akun, keranjang, maupun transaksi online di website. Pemesanan dilakukan dengan menghubungi toko via WhatsApp atau datang langsung ke toko.'
  },
  {
    label: 'Apa itu aplikasi Udayana Store?',
    content: 'Udayana Store adalah aplikasi resmi Toko Sembako Udayana untuk perangkat Android. Aplikasi sudah dapat diunduh melalui tombol di bagian “Aplikasi” pada halaman ini (berkas APK melalui Google Drive). Transaksi tetap dilayani via WhatsApp atau kunjungan langsung ke toko.'
  },
  {
    label: 'Apakah harga di website sudah pasti?',
    content: 'Harga di website adalah estimasi dan dapat berubah mengikuti harga pasar. Harga terbaru, ketersediaan stok, serta biaya pengiriman (jika ada) dikonfirmasi langsung oleh admin toko via WhatsApp.'
  },
  {
    label: 'Apakah menyediakan pengiriman?',
    content: 'Pengiriman dapat diatur untuk area Denpasar. Jangkauan wilayah, jadwal, dan biaya kirim akan diinformasikan saat konfirmasi pesanan via WhatsApp. Anda juga dapat mengambil pesanan langsung di toko.'
  },
  {
    label: 'Metode pembayaran apa saja yang tersedia?',
    content: 'Opsi pembayaran dikonfirmasi langsung oleh admin toko saat pemesanan via WhatsApp. Silakan tanyakan metode yang tersedia sebelum melakukan pembayaran.'
  },
  {
    label: 'Produk apa saja yang dijual?',
    content: 'Kami menyediakan beras, minyak goreng, gula pasir, telur, tepung, bumbu dapur, air mineral, kopi, hingga perlengkapan rumah tangga. Katalog di halaman ini menampilkan produk pilihan; tanyakan produk lainnya melalui WhatsApp.'
  }
]

export const privacySections: PrivacySection[] = [
  {
    id: 'pendahuluan',
    title: 'Pendahuluan',
    icon: 'i-lucide-info',
    paragraphs: [
      'Kebijakan Privasi ini menjelaskan bagaimana Toko Sembako Udayana (“kami”) menangani informasi saat Anda mengunjungi website ini. Website ini adalah landing page statis yang berfungsi sebagai etalase informasi produk, katalog, dan kontak toko — tanpa akun pengguna, keranjang, maupun transaksi online.',
      'Dengan menggunakan website ini, Anda memahami bahwa setiap transaksi dan komunikasi pemesanan dilakukan melalui WhatsApp atau kunjungan langsung ke toko, bukan melalui sistem akun atau pembayaran online di website.'
    ]
  },
  {
    id: 'data-yang-diberikan',
    title: 'Data yang Anda Berikan Secara Sukarela',
    icon: 'i-lucide-message-square-text',
    paragraphs: [
      'Formulir “Pesan Cepat” di bagian Kontak tidak mengirim atau menyimpan data ke server kami. Nama, nomor WhatsApp, dan pesan yang Anda tulis hanya disusun di perangkat Anda menjadi teks pesan, lalu dibuka di aplikasi WhatsApp Anda.',
      'Apabila Anda menghubungi kami melalui WhatsApp atau telepon, kami menerima nomor telepon dan isi pesan yang Anda kirimkan. Data tersebut kami gunakan hanya untuk menjawab pertanyaan, mengecek ketersediaan stok, serta memproses pesanan Anda.'
    ]
  },
  {
    id: 'aplikasi-udayana-store',
    title: 'Aplikasi Udayana Store',
    icon: 'i-lucide-smartphone',
    paragraphs: [
      'Website ini tidak memiliki fitur transaksi, keranjang belanja, atau penyimpanan riwayat pesanan. Bagian “Aplikasi” menampilkan tombol unduh berkas aplikasi Udayana Store (APK Android) yang disimpan di Google Drive. Saat Anda menekan tombol unduh, Anda akan diarahkan ke layanan Google Drive di luar website ini.',
      'Setelah aplikasi terpasang, penggunaan aplikasi diatur oleh kebijakan privasi aplikasi Udayana Store yang terpisah. Layanan Google Drive tunduk pada kebijakan privasi Google.'
    ]
  },
  {
    id: 'cookie-dan-pelacakan',
    title: 'Cookie & Teknologi Pelacakan',
    icon: 'i-lucide-shield-check',
    paragraphs: [
      'Website ini tidak menggunakan cookie iklan, cookie analitik pihak ketiga, maupun teknologi pelacakan untuk membuat profil pengunjung.'
    ],
    list: [
      'Preferensi tema terang dapat disimpan di penyimpanan lokal browser (localStorage) semata-mata agar tampilan tetap konsisten.',
      'Kami tidak menjual, menyewakan, atau membagikan data pengunjung kepada pihak ketiga untuk tujuan pemasaran.'
    ]
  },
  {
    id: 'pihak-ketiga',
    title: 'Layanan Pihak Ketiga',
    icon: 'i-lucide-external-link',
    paragraphs: [
      'Beberapa fitur di website ini melibatkan layanan pihak ketiga yang memiliki kebijakan privasi masing-masing:'
    ],
    list: [
      'WhatsApp (Meta) — digunakan untuk komunikasi dengan toko dan tautan chat wa.me.',
      'Google Maps — digunakan untuk menampilkan peta lokasi, tautan rute, dan ulasan pembeli.',
      'Google Drive — tujuan tautan unduhan berkas aplikasi Udayana Store (APK Android).',
      'Google Fonts — digunakan untuk memuat jenis huruf tampilan website.',
      'Penyedia hosting statis — memproses log akses standar (seperti alamat IP dan jenis peramban) untuk keperluan keamanan dan kinerja layanan.'
    ]
  },
  {
    id: 'keamanan-data',
    title: 'Penyimpanan & Keamanan Data',
    icon: 'i-lucide-shield-check',
    paragraphs: [
      'Karena website ini hanya landing page statis tanpa fitur pendaftaran akun, keranjang belanja, maupun basis data pelanggan, kami tidak menyimpan data pribadi Anda di server website.',
      'Data yang Anda kirimkan melalui WhatsApp atau telepon disimpan seperlunya untuk keperluan pelayanan pesanan dan akan kami jaga kerahasiaannya.'
    ]
  },
  {
    id: 'hak-anda',
    title: 'Hak & Pilihan Anda',
    icon: 'i-lucide-handshake',
    paragraphs: [
      'Anda dapat meminta informasi mengenai data yang pernah Anda kirimkan kepada kami, meminta perbaikan jika terdapat kekeliruan, atau meminta penghapusan data yang tidak lagi diperlukan untuk keperluan transaksi.',
      'Permintaan tersebut dapat disampaikan melalui kontak toko yang tercantum di bagian bawah halaman ini.'
    ]
  },
  {
    id: 'perubahan-kebijakan',
    title: 'Perubahan Kebijakan',
    icon: 'i-lucide-clipboard-check',
    paragraphs: [
      'Kebijakan Privasi ini dapat diperbarui sewaktu-waktu untuk menyesuaikan layanan atau ketentuan yang berlaku. Tanggal pembaruan terakhir selalu tercantum di bagian atas halaman ini.'
    ]
  }
]
