<script setup lang="ts">
const { site, generalWhatsAppUrl, ratingLabel, currentYear } = useSiteViewModel()
const { categories } = useHomeViewModel()
const { selectCategory } = useProductsViewModel()

const footerCategories = computed(() => categories.value.slice(0, 6))
</script>

<template>
  <footer class="relative overflow-hidden bg-secondary-950 text-primary-100/75">
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <div class="absolute -top-40 -left-24 size-96 rounded-full bg-primary-500/15 blur-3xl" />
      <div class="absolute -right-24 -bottom-32 size-96 rounded-full bg-primary-400/10 blur-3xl" />
      <div class="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary-400/60 to-transparent" />
    </div>

    <UContainer class="relative py-14 sm:py-16">
      <div class="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div class="lg:col-span-4">
          <AppLogo tone="light" />

          <p class="mt-5 max-w-sm text-sm/7 text-primary-100/70">
            Toko sembako keluarga di Denpasar Barat, Bali. Menyediakan beras, minyak goreng, gula, telur, bumbu dapur, minuman, dan perlengkapan rumah tangga dengan harga bersahabat.
          </p>

          <div class="mt-5 flex flex-wrap items-center gap-3">
            <UButton
              color="success"
              icon="i-simple-icons-whatsapp"
              label="WhatsApp"
              :to="generalWhatsAppUrl"
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
              class="rounded-xl font-semibold"
            />
            <UButton
              color="neutral"
              variant="outline"
              icon="i-lucide-map-pin"
              label="Google Maps"
              :to="site.maps.url"
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
              class="rounded-xl border-white/20 bg-transparent font-semibold text-white hover:bg-white/10"
            />
          </div>

          <div class="mt-6 inline-flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-primary-100/80">
            <UIcon name="i-lucide-star" class="size-4 fill-current text-primary-300" />
            <span>
              <strong class="font-bold text-white">{{ ratingLabel }}</strong> dari {{ site.rating.count }} ulasan Google Maps
            </span>
          </div>
        </div>

        <nav class="lg:col-span-2" aria-label="Navigasi footer">
          <p class="text-sm font-bold text-white">
            Jelajahi
          </p>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li v-for="item in site.navItems" :key="item.to">
              <NuxtLink :to="item.to" class="transition-colors hover:text-white">
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <nav class="lg:col-span-3" aria-label="Kategori produk">
          <p class="text-sm font-bold text-white">
            Kategori Pilihan
          </p>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li v-for="category in footerCategories" :key="category.id">
              <NuxtLink
                :to="{ path: '/', hash: '#produk' }"
                class="inline-flex items-center gap-2 transition-colors hover:text-white"
                @click="selectCategory(category.id)"
              >
                <UIcon :name="category.icon" class="size-4 text-primary-300" />
                {{ category.name }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="lg:col-span-3">
          <p class="text-sm font-bold text-white">
            Kontak &amp; Jam Buka
          </p>
          <ul class="mt-4 space-y-3.5 text-sm">
            <li class="flex gap-2.5">
              <UIcon name="i-lucide-map-pin" class="mt-0.5 size-4.5 shrink-0 text-primary-300" />
              <span>{{ site.address.full }}</span>
            </li>
            <li>
              <a :href="site.phone.href" class="flex gap-2.5 transition-colors hover:text-white">
                <UIcon name="i-lucide-phone" class="mt-0.5 size-4.5 shrink-0 text-primary-300" />
                <span>{{ site.phone.display }}</span>
              </a>
            </li>
            <li class="flex gap-2.5">
              <UIcon name="i-lucide-clock" class="mt-0.5 size-4.5 shrink-0 text-primary-300" />
              <div>
                <p class="font-semibold text-white/90">
                  Senin–Jumat
                </p>
                <p>09.00–15.30 WITA</p>
                <p class="mt-1 text-primary-100/55">
                  Sabtu–Minggu: Tutup
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 pb-20 text-xs text-primary-100/55 sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ currentYear }} {{ site.name }}. Semua hak dilindungi.</p>
        <div class="flex flex-wrap items-center gap-x-5 gap-y-2">
          <NuxtLink to="/kebijakan-privasi" class="transition-colors hover:text-white">
            Kebijakan Privasi
          </NuxtLink>
          <NuxtLink to="/#beranda" class="inline-flex items-center gap-1.5 transition-colors hover:text-white">
            Kembali ke atas
            <UIcon name="i-lucide-arrow-up-right" class="size-3.5" />
          </NuxtLink>
        </div>
      </div>
    </UContainer>
  </footer>
</template>
