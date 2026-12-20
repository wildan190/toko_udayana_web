<script setup lang="ts">
const { site, generalWhatsAppUrl, ratingLabel } = useSiteViewModel()
const { heroHighlights } = useHomeViewModel()
const { isAvailable, downloadUrl, downloadAriaLabel } = useAppViewModel()

const downloadLabel = computed(() => isAvailable.value ? 'Unduh Aplikasi' : 'Aplikasi Segera Hadir')
</script>

<template>
  <section
    id="beranda"
    class="relative overflow-hidden bg-secondary-950 pt-12 pb-28 text-white sm:pt-16 sm:pb-32 lg:pt-20 lg:pb-36"
  >
    <!-- Latar dekoratif -->
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <div class="absolute inset-0 bg-linear-to-br from-secondary-950 via-secondary-900 to-secondary-950" />
      <div class="absolute -top-32 -right-24 size-[34rem] rounded-full bg-primary-500/30 blur-3xl" />
      <div class="absolute -bottom-40 -left-24 size-[30rem] rounded-full bg-primary-400/15 blur-3xl" />
      <div
        class="absolute inset-0 opacity-[0.07]"
        style="background-image: linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px); background-size: 56px 56px; mask-image: radial-gradient(ellipse at center, black 20%, transparent 75%);"
      />
    </div>

    <UContainer class="relative">
      <div class="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 xl:gap-16">
        <!-- Kolom teks -->
        <div class="text-center lg:text-left">
          <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-primary-100 backdrop-blur-sm">
            <span class="relative flex size-2">
              <span class="absolute inline-flex size-full animate-ping rounded-full bg-primary-300 opacity-75" />
              <span class="relative inline-flex size-2 rounded-full bg-primary-300" />
            </span>
            Toko sembako keluarga di Denpasar Barat, Bali
          </span>

          <h1 class="mt-6 text-4xl leading-[1.1] font-extrabold tracking-[-0.03em] text-balance sm:text-5xl lg:text-[3.35rem] xl:text-6xl">
            Sembako lengkap,
            <span class="relative inline-block text-primary-300">
              harga bersahabat
              <svg
                class="absolute -bottom-2 left-0 h-2.5 w-full text-primary-400/70 sm:h-3"
                viewBox="0 0 220 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9C40 3 80 2 116 5c38 3 68 3 102-2"
                  stroke="currentColor"
                  stroke-width="4"
                  stroke-linecap="round"
                />
              </svg>
            </span>
            untuk keluarga Bali.
          </h1>

          <p class="mx-auto mt-6 max-w-xl text-base/7 text-primary-100/80 sm:text-lg/8 lg:mx-0">
            {{ site.description }}
          </p>

          <div class="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-stretch lg:justify-start">
            <UButton
              size="xl"
              color="success"
              icon="i-simple-icons-whatsapp"
              label="Pesan via WhatsApp"
              :to="generalWhatsAppUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="justify-center rounded-xl px-6 font-bold shadow-lg shadow-secondary-950/40 sm:flex-1"
            />
            <UButton
              size="xl"
              color="neutral"
              variant="outline"
              trailing-icon="i-lucide-arrow-down"
              label="Lihat Katalog Produk"
              to="/#produk"
              class="justify-center rounded-xl border-white/25 bg-white/5 px-6 font-semibold text-white hover:bg-white/10 sm:flex-1"
            />
            <UButton
              size="xl"
              :color="isAvailable ? 'primary' : 'neutral'"
              :variant="isAvailable ? 'solid' : 'outline'"
              icon="i-lucide-download"
              :label="downloadLabel"
              :to="isAvailable ? downloadUrl : undefined"
              :disabled="!isAvailable"
              :aria-label="downloadAriaLabel"
              target="_blank"
              rel="noopener noreferrer"
              class="justify-center rounded-xl px-6 font-bold shadow-lg shadow-secondary-950/40"
              :class="!isAvailable && 'border-white/25 bg-white/5 text-white/80'"
            />
          </div>

          <ul class="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-sm text-primary-100/85 lg:justify-start">
            <li
              v-for="highlight in heroHighlights"
              :key="highlight.label"
              class="inline-flex items-center gap-1.5"
            >
              <UIcon :name="highlight.icon" class="size-4.5 shrink-0 text-primary-300" />
              {{ highlight.label }}
            </li>
          </ul>

          <div class="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              :href="site.maps.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 py-2 pr-4 pl-2.5 backdrop-blur-sm transition-colors hover:bg-white/10"
              :aria-label="`Lihat ulasan ${site.name} di Google Maps`"
            >
              <span class="grid size-9 place-items-center rounded-xl bg-white shadow-sm">
                <GoogleGlyph class="size-5" />
              </span>
              <span class="text-left">
                <span class="flex items-center gap-2">
                  <span class="text-sm leading-none font-extrabold">{{ ratingLabel }}</span>
                  <StarRating :rating="site.rating.value" size="sm" />
                </span>
                <span class="mt-1 block text-[11px] leading-none text-primary-100/70">
                  dari {{ site.rating.count }} ulasan Google Maps
                </span>
              </span>
            </a>

            <span class="inline-flex items-center gap-1.5 text-xs text-primary-100/70">
              <UIcon name="i-lucide-map-pin" class="size-4 text-primary-300" />
              {{ site.address.short }}
            </span>
          </div>
        </div>

        <!-- Kolom ilustrasi -->
        <div class="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div
            class="absolute -inset-3 rounded-[2.5rem] bg-linear-to-br from-primary-400/35 via-primary-500/10 to-transparent blur-2xl"
            aria-hidden="true"
          />

          <div class="relative rounded-[2rem] border border-white/15 bg-white/10 p-2.5 shadow-2xl shadow-secondary-950/50 backdrop-blur-sm">
            <div class="overflow-hidden rounded-[1.55rem] bg-linear-to-b from-primary-50 to-white">
              <img
                src="/images/hero-sembako.svg"
                alt="Ilustrasi toko Sembako Udayana dengan rak beras, minyak goreng, telur, dan kebutuhan dapur sehari-hari"
                width="800"
                height="640"
                fetchpriority="high"
                class="h-auto w-full"
              >
            </div>
          </div>

          <!-- Kartu rating mengambang -->
          <div class="absolute top-5 left-2 flex animate-float items-center gap-3 rounded-2xl bg-white p-3 pr-4 shadow-xl shadow-secondary-950/30 ring-1 ring-secondary-900/5 sm:-left-5 sm:top-8 sm:p-3.5">
            <span class="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-50">
              <GoogleGlyph class="size-5" />
            </span>
            <span>
              <span class="flex items-center gap-1.5">
                <span class="text-lg leading-none font-extrabold text-secondary-950">{{ ratingLabel }}</span>
                <StarRating :rating="site.rating.value" size="sm" />
              </span>
              <span class="mt-1 block text-[11px] leading-none font-medium text-neutral-500">
                {{ site.rating.count }} ulasan di Google Maps
              </span>
            </span>
          </div>

          <!-- Kartu jam buka mengambang -->
          <div class="absolute -bottom-5 right-2 flex animate-float-slow items-center gap-3 rounded-2xl bg-white p-3 pr-4 shadow-xl shadow-secondary-950/30 ring-1 ring-secondary-900/5 sm:-right-4 sm:-bottom-6 sm:p-3.5">
            <span class="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-100 text-primary-700">
              <UIcon name="i-lucide-clock" class="size-5" />
            </span>
            <span>
              <span class="block text-[13px] leading-none font-bold text-secondary-950">
                Buka Senin–Jumat
              </span>
              <span class="mt-1.5 block text-[11px] leading-none font-medium text-neutral-500">
                09.00–15.30 WITA
              </span>
            </span>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
