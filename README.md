# Toko Sembako Udayana — Landing Page

Landing page statis (SSG) untuk **Toko Sembako Udayana**, toko sembako keluarga di Jl. P.B. Sudirman No. 57, Dauh Puri, Denpasar Barat, Bali. Dibangun dengan **Nuxt 4**, **Nuxt UI v4**, dan **Tailwind CSS v4**, dengan struktur **MVVM** (Model – ViewModel – View) yang sederhana dan rapi.

Tema warna: **biru muda, biru tua, dan putih** (mode terang dipaksakan, tanpa dark mode).

> **Lingkup:** ini murni landing page informasi. Tidak ada akun pengguna, keranjang belanja, pembayaran, atau transaksi online di website. Katalog hanya menampilkan produk dan estimasi harga; komunikasi belanja diarahkan ke WhatsApp atau kunjungan langsung ke toko.

## Fitur

- Hero section dengan ilustrasi toko SVG buatan sendiri, rating Google, dan CTA WhatsApp.
- Bar statistik, 8 kategori produk, katalog 14 produk dengan pencarian & filter kategori (tanpa keranjang/transaksi).
- Tombol "Tanya Stok via WhatsApp" di setiap produk dengan pesan otomatis berisi nama produk.
- 3 paket sembako, bagian **Aplikasi Udayana Store** dengan tombol unduh APK Android (±20 MB, via Google Drive), 6 keunggulan, 4 langkah cara belanja, 3 ringkasan ulasan Google Maps.
- FAQ interaktif (accordion), bagian kontak dengan peta Google Maps, formulir pesan cepat ke WhatsApp, dan CTA penutup.
- Halaman Kebijakan Privasi.
- SEO lengkap: title, description, keywords, canonical, Open Graph, Twitter Card, geo meta, JSON-LD (`WebSite`, `WebPage`, `LocalBusiness`/`GroceryStore`, `ItemList` produk, `FAQPage`), `robots.txt`, `sitemap.xml`, dan `llms.txt`.
- Output statis siap deploy ke hosting apa pun (`nuxt generate`).

## Teknologi

- [Nuxt 4](https://nuxt.com)
- [Nuxt UI 4](https://ui.nuxt.com) + [Tailwind CSS 4](https://tailwindcss.com)
- TypeScript, ESLint (`@nuxt/eslint` + aturan Nuxt UI)
- Ikon lokal `@iconify-json/lucide` dan `@iconify-json/simple-icons` (tanpa request ke Iconify saat runtime)

## Menjalankan Proyek

```bash
pnpm install
pnpm dev        # server pengembangan di http://localhost:3000
pnpm lint       # cek lint
pnpm typecheck  # cek tipe TypeScript
pnpm generate   # build statis ke .output/public
pnpm preview    # pratinjau hasil build di http://localhost:4173 (jalankan setelah generate)
```

## Struktur MVVM

```text
toko_udayana_web/
├── app/
│   ├── app.vue                     # Kerangka aplikasi: header, halaman, footer, FAB WhatsApp
│   ├── app.config.ts               # Tema Nuxt UI (header, warna, dsb.)
│   ├── assets/css/main.css         # Palet ocean/navy/whatsapp, font, animasi, base style
│   ├── components/                 # Komponen UI presentasional
│   │   ├── sections/               # Hero, Kategori, Produk, Paket, Aplikasi, Keunggulan, Cara Belanja, Ulasan, FAQ, Kontak, CTA
│   │   ├── AppHeader.vue
│   │   ├── AppFooter.vue
│   │   ├── ProductCard.vue
│   │   └── ...
│   ├── pages/
│   │   ├── index.vue               # Menghubungkan HomeView + SEO beranda
│   │   └── kebijakan-privasi.vue   # Menghubungkan PrivacyPolicyView + SEO
│   ├── views/                      # View: merangkai section menjadi halaman
│   │   ├── HomeView.vue
│   │   └── PrivacyPolicyView.vue
│   └── viewmodels/                 # ViewModel (auto-import lewat `imports.dirs`)
│       ├── useSiteViewModel.ts     # Info toko, URL situs, tautan WhatsApp umum
│       ├── useHomeViewModel.ts     # Statistik, kategori, fitur, langkah, testimoni, FAQ
│       ├── useProductsViewModel.ts # Pencarian, filter kategori, "tampilkan semua"
│       ├── usePackagesViewModel.ts # Paket sembako + label harga + pesan WhatsApp
│       ├── useAppViewModel.ts      # Status tombol unduh & pratinjau Udayana Store
│       ├── useContactViewModel.ts  # Formulir kontak cepat + validasi
│       └── useSeoViewModel.ts      # Meta SEO & JSON-LD (beranda dan kebijakan privasi)
├── shared/                         # Kode yang dipakai bersama klien & server
│   ├── models/                     # Model: tipe & data konten
│   │   ├── site.model.ts           # Identitas toko, alamat, jam buka, rating, navigasi, SEO
│   │   ├── product.model.ts        # Kategori, 14 produk, 3 paket
│   │   ├── app.model.ts            # Konfigurasi aplikasi & tautan unduh Udayana Store (APK)
│   │   └── content.model.ts        # Fitur, langkah, testimoni, FAQ, konten privasi
│   └── utils/
│       ├── site.ts                 # Format rupiah/tanggal, penyusun pesan & URL WhatsApp
│       └── seo.ts                  # Penyusun schema JSON-LD
├── server/routes/
│   ├── robots.txt.ts               # /robots.txt
│   ├── sitemap.xml.ts              # /sitemap.xml
│   └── llms.txt.ts                 # /llms.txt
├── scripts/preview.mjs             # Server statis lokal untuk `pnpm preview`
└── public/                         # Aset statis: logo & favicon, ikon PWA, OG cover, ilustrasi hero, manifest
```

Alur MVVM:

- **Model** (`shared/models`, `shared/utils`) — data toko, produk, aplikasi, konten, dan fungsi murni (format harga, penyusun pesan WhatsApp, schema SEO). Tidak bergantung pada Vue.
- **ViewModel** (`app/viewmodels`) — state reaktif, computed, dan aksi (filter produk, status tombol unduh aplikasi, validasi formulir, meta SEO). Auto-imported oleh Nuxt.
- **View** (`app/views`, `app/pages`, `app/components`) — tampilan dan komposisi section; halaman hanya menghubungkan View dengan ViewModel SEO.

## Mengubah Data Toko

| Ingin mengubah | Lokasi |
| --- | --- |
| Nama, alamat, telepon/WA, jam buka, rating, koordinat, Google Maps, navigasi, keyword & meta SEO | `shared/models/site.model.ts` |
| Daftar kategori, produk, harga, badge, paket sembako | `shared/models/product.model.ts` |
| Nama aplikasi, deskripsi, fitur, status, dan tautan unduh APK | `shared/models/app.model.ts` |
| Keunggulan, langkah belanja, testimoni, FAQ, konten kebijakan privasi | `shared/models/content.model.ts` |
| Warna brand, radius, font | `app/assets/css/main.css` dan `app/app.config.ts` |
| URL kanonis / domain | Environment variable `NUXT_PUBLIC_SITE_URL` atau nilai default di `nuxt.config.ts` |

### Mengubah Tautan Unduh Aplikasi Udayana Store

Saat ini aplikasi berstatus **"Tersedia"**: tombol "Unduh Udayana Store" di bagian Aplikasi mengarah ke berkas `app-arm64-v8a-release.apk` (±20 MB) yang di-host di Google Drive. Semua pengaturan ada di `shared/models/app.model.ts` (`udayanaApp`):

- `download.url` — tautan unduhan langsung. Kosongkan atau ubah `availability` menjadi `'coming-soon'` untuk menonaktifkan tombol dan menampilkan status "Segera Hadir".
- `download.label`, `download.platform`, `download.fileName`, `download.fileSize`, `download.source` — teks yang tampil di tombol dan `llms.txt`.
- `note` — catatan di bawah tombol unduh.
- `features` — daftar fitur unggulan aplikasi.

Setelah mengubah, jalankan `pnpm generate`. Status dan tautan otomatis ikut tercantum di `llms.txt`.

### Domain Kustom

Domain default adalah `https://tokoudayana.biz.id`. Saat build/deploy, atur environment variable berikut bila ingin memakai domain lain agar canonical, Open Graph, sitemap, robots, `llms.txt`, dan JSON-LD memakai domain tersebut:

```bash
NUXT_PUBLIC_SITE_URL=https://domain-anda.id pnpm generate
```

Atau ubah nilai default `runtimeConfig.public.siteUrl` di `nuxt.config.ts`.

## Catatan Data & Konten

- Nama toko, alamat, nomor telepon/WhatsApp, jam buka, koordinat, dan rating (5,0 dari 6 ulasan) mengacu pada listing publik **SEMBAKO UDAYANA** di Google Maps yang diperiksa pada Desember 2026. Perbarui jika data sudah berubah.
- **Harga produk dan paket di katalog adalah estimasi** untuk keperluan tampilan, bukan daftar harga resmi. Halaman menampilkan disclaimer dan mengarahkan konfirmasi stok, harga akhir, serta opsi pengiriman melalui WhatsApp.
- Website tidak memproses pesanan maupun pembayaran; semua tombol belanja hanya membuka percakapan WhatsApp atau tautan eksternal.
- Testimoni merupakan ringkasan ringan dari ulasan publik Google Maps tanpa nama pembeli.
- Formulir kontak cepat tidak mengirim data ke server; pesan disusun di browser lalu dibuka melalui WhatsApp.
- Tautan unduhan aplikasi mengarah ke berkas APK Android (`app-arm64-v8a-release.apk`) di Google Drive. Perbarui `download` di `shared/models/app.model.ts` bila berkas atau tautannya berganti; sesuaikan juga daftar `features` dengan fitur final aplikasi.
- Website tidak memuat klaim yang belum terverifikasi (misalnya sertifikasi halal, metode pembayaran tertentu, atau pengiriman gratis).

## SEO & Berkas Statis

- `app/viewmodels/useSeoViewModel.ts` — meta & JSON-LD beranda dan halaman privasi.
- `shared/utils/seo.ts` — schema `WebSite`, `WebPage`, `LocalBusiness` + `GroceryStore`, `ItemList` produk, `FAQPage`, `BreadcrumbList`.
- `server/routes/robots.txt.ts`, `sitemap.xml.ts`, `llms.txt.ts` — dibuat saat build dan diprerender menjadi berkas statis.
- Logo & favicon: `public/images/logo-emblem.png` (globe transparan untuk header/footer), `public/images/logo-udayana.png` (logo lengkap), `public/icon-512.png`, `public/icon-192.png`, `public/icon-maskable-512.png`, `public/apple-touch-icon.png`, `public/favicon.ico`, `public/favicon-16.png`, `public/favicon-32x32.png`, `public/favicon-48.png`.
- `public/images/og-cover.png` (1200×630), `public/images/hero-sembako.svg`, `public/site.webmanifest`.
- Perbarui tanggal `seo.updatedAt` di `shared/models/site.model.ts` saat konten berubah (dipakai untuk `lastmod` sitemap dan `dateModified` schema).

## Deploy Statis

Hasil `pnpm generate` berada di `.output/public`. Unggah folder tersebut ke hosting statis pilihan Anda (Netlify, Vercel, Cloudflare Pages, GitHub Pages, Nginx, dsb.). Karena `robots.txt`, `sitemap.xml`, dan `llms.txt` ikut diprerender, tidak diperlukan server Node saat produksi.

## Lisensi

Proyek ini menggunakan lisensi MIT (lihat `LICENSE`).
