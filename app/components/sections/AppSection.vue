<script setup lang="ts">
const {
  app,
  isAvailable,
  statusLabel,
  downloadCaption,
  downloadTitle,
  downloadMeta,
  downloadAriaLabel,
  downloadUrl,
  downloadQrUrl,
  previewProducts,
  previewCategories
} = useAppViewModel()
</script>

<template>
  <section id="aplikasi" class="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
    <UContainer>
      <div class="relative overflow-hidden rounded-[2.25rem] bg-linear-to-br from-secondary-950 via-secondary-900 to-primary-950 px-6 py-10 text-white shadow-2xl shadow-secondary-950/25 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
        <!-- Dekorasi latar -->
        <div class="pointer-events-none absolute inset-0" aria-hidden="true">
          <div class="absolute -top-28 -right-20 size-96 rounded-full bg-primary-500/30 blur-3xl" />
          <div class="absolute -bottom-32 -left-16 size-80 rounded-full bg-primary-400/15 blur-3xl" />
          <div
            class="absolute inset-0 opacity-[0.06]"
            style="background-image: radial-gradient(#fff 1.2px, transparent 1.2px); background-size: 24px 24px;"
          />
        </div>

        <div class="relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <!-- Kolom teks & tombol unduh -->
          <div class="text-center lg:text-left">
            <div class="flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
              <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-primary-100 backdrop-blur-sm">
                <UIcon name="i-lucide-smartphone" class="size-3.5 text-primary-300" />
                Aplikasi {{ app.name }}
              </span>
              <span
                class="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-extrabold tracking-wide uppercase"
                :class="isAvailable
                  ? 'bg-success-400/20 text-success-200 ring-1 ring-success-300/30'
                  : 'bg-primary-400/20 text-primary-200 ring-1 ring-primary-300/30'"
              >
                <span class="relative flex size-1.5">
                  <span class="absolute inline-flex size-full animate-ping rounded-full bg-current opacity-60" />
                  <span class="relative inline-flex size-1.5 rounded-full bg-current" />
                </span>
                {{ statusLabel }}
              </span>
            </div>

            <h2 class="mt-5 text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-4xl lg:text-[2.6rem]">
              Belanja sembako makin praktis lewat
              <span class="text-primary-300">{{ app.name }}</span>
            </h2>

            <p class="mx-auto mt-4 max-w-xl text-sm/7 text-primary-100/80 sm:text-base/7.5 lg:mx-0">
              {{ app.description }}
            </p>

            <ul class="mx-auto mt-8 grid max-w-xl gap-4 text-left sm:grid-cols-2 lg:mx-0">
              <li
                v-for="feature in app.features"
                :key="feature.title"
                class="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm"
              >
                <span
                  class="grid size-10 shrink-0 place-items-center rounded-xl"
                  :class="feature.tileClass"
                >
                  <UIcon :name="feature.icon" class="size-5" />
                </span>
                <span>
                  <span class="block text-sm leading-snug font-bold text-white">{{ feature.title }}</span>
                  <span class="mt-1 block text-xs/5 text-primary-100/70">{{ feature.description }}</span>
                </span>
              </li>
            </ul>

            <div class="mx-auto mt-8 max-w-lg lg:mx-0">
              <component
                :is="isAvailable ? 'a' : 'div'"
                :href="isAvailable ? downloadUrl : undefined"
                :download="isAvailable ? app.download.fileName : undefined"
                :aria-disabled="isAvailable ? undefined : 'true'"
                :aria-label="downloadAriaLabel"
                class="group flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left transition-all"
                :class="isAvailable
                  ? 'bg-white text-secondary-950 shadow-xl shadow-secondary-950/30 hover:-translate-y-0.5 hover:bg-primary-50'
                  : 'cursor-not-allowed border border-white/15 bg-white/5 text-white'"
              >
                <span
                  class="grid size-12 shrink-0 place-items-center rounded-xl"
                  :class="isAvailable ? 'bg-secondary-950 text-white' : 'bg-white/10 text-primary-200'"
                >
                  <UIcon :name="isAvailable ? 'i-lucide-download' : 'i-lucide-hourglass'" class="size-5" />
                </span>
                <span class="flex min-w-0 flex-col leading-tight">
                  <span
                    class="text-[11px] font-bold tracking-wide uppercase"
                    :class="isAvailable ? 'text-primary-700' : 'text-primary-100/65'"
                  >
                    {{ downloadCaption }}
                  </span>
                  <span class="mt-1 text-base font-extrabold">{{ downloadTitle }}</span>
                  <span
                    class="mt-1 text-[11px] font-medium"
                    :class="isAvailable ? 'text-neutral-500' : 'text-primary-100/60'"
                  >
                    {{ downloadMeta }}
                  </span>
                </span>
                <UIcon
                  v-if="isAvailable"
                  name="i-lucide-arrow-down-to-line"
                  class="ms-auto size-5 shrink-0 text-primary-700 transition-transform group-hover:translate-y-0.5"
                />
              </component>

              <!-- Metode unduh alternatif: pindai QR -->
              <a
                v-if="isAvailable"
                :href="downloadUrl"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`Pindai QR atau klik untuk mengunduh ${app.name}`"
                class="mt-3 flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-sm transition-colors hover:border-primary-300/40 hover:bg-white/10 sm:flex-row sm:text-left"
              >
                <span class="shrink-0 rounded-2xl bg-white p-2 shadow-lg shadow-secondary-950/30">
                  <img
                    :src="downloadQrUrl"
                    :alt="`QR unduhan aplikasi ${app.name}`"
                    width="384"
                    height="384"
                    loading="lazy"
                    decoding="async"
                    class="size-44"
                  >
                </span>
                <span class="min-w-0">
                  <span class="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-primary-200 uppercase">
                    <UIcon name="i-lucide-scan-line" class="size-3.5" />
                    Metode Lain
                  </span>
                  <span class="mt-1.5 block text-sm font-extrabold text-white">
                    Pindai QR dengan kamera ponsel
                  </span>
                  <span class="mt-1 block text-xs/5 text-primary-100/70">
                    Arahkan kamera ke QR untuk langsung mengunduh {{ app.name }} tanpa mengetik apa pun.
                  </span>
                </span>
              </a>
            </div>

            <p class="mx-auto mt-4 flex max-w-md items-start justify-center gap-2 text-left text-xs/5 text-primary-100/60 lg:mx-0 lg:justify-start">
              <UIcon name="i-lucide-info" class="mt-0.5 size-4 shrink-0 text-primary-300" />
              <span>{{ app.note }}</span>
            </p>
          </div>

          <!-- Mockup ponsel dengan tampilan aplikasi -->
          <div class="relative mx-auto w-full max-w-[19rem]" aria-hidden="true">
            <div class="absolute inset-x-6 top-6 bottom-6 rounded-[3rem] bg-primary-400/30 blur-3xl" />

            <div class="relative rounded-[2.6rem] border border-white/15 bg-secondary-950 p-2.5 shadow-2xl shadow-secondary-950/60 ring-1 ring-white/10">
              <!-- Layar -->
              <div class="overflow-hidden rounded-[2.1rem] bg-primary-50/70">
                <!-- Status bar -->
                <div class="flex items-center justify-between bg-white px-5 pt-3 pb-1 text-[10px] font-bold text-secondary-950">
                  <span>09.41</span>
                  <span class="h-5 w-20 rounded-full bg-secondary-950" />
                  <span class="flex items-center gap-1">
                    <span class="h-2 w-3 rounded-[2px] bg-secondary-950" />
                    <span class="h-2 w-4 rounded-[2px] bg-secondary-950/80" />
                  </span>
                </div>

                <!-- Header aplikasi -->
                <div class="bg-white px-4 pt-3 pb-4">
                  <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                      <span class="grid size-8 place-items-center rounded-xl bg-secondary-950 text-primary-300">
                        <UIcon name="i-lucide-shopping-basket" class="size-4" />
                      </span>
                      <span>
                        <span class="block text-[13px] leading-none font-extrabold text-secondary-950">{{ app.name }}</span>
                        <span class="mt-1 block text-[9px] leading-none font-medium text-neutral-500">{{ app.tagline }}</span>
                      </span>
                    </div>
                    <span class="grid size-8 place-items-center rounded-xl bg-primary-50 text-primary-700">
                      <UIcon name="i-lucide-bell" class="size-4" />
                    </span>
                  </div>

                  <div class="mt-3 flex items-center gap-2 rounded-xl bg-primary-50 px-3 py-2 text-[10px] font-medium text-neutral-500 ring-1 ring-primary-100">
                    <UIcon name="i-lucide-search" class="size-3.5 text-primary-600" />
                    Cari beras, minyak, telur…
                  </div>

                  <div class="mt-3 flex gap-1.5 overflow-hidden">
                    <span
                      v-for="(category, index) in previewCategories"
                      :key="category.id"
                      class="inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[9px] font-bold"
                      :class="index === 0
                        ? 'bg-secondary-950 text-white'
                        : 'bg-primary-50 text-secondary-700 ring-1 ring-primary-100'"
                    >
                      <UIcon :name="category.icon" class="size-2.5" />
                      {{ category.label }}
                    </span>
                  </div>
                </div>

                <!-- Konten katalog mini -->
                <div class="px-4 pt-4 pb-3">
                  <div class="flex items-center justify-between">
                    <span class="text-[10px] font-extrabold tracking-wide text-secondary-950 uppercase">Produk Pilihan</span>
                    <span class="text-[9px] font-semibold text-primary-700">Lihat semua</span>
                  </div>

                  <div class="mt-2.5 grid grid-cols-2 gap-2.5">
                    <div
                      v-for="product in previewProducts"
                      :key="product.id"
                      class="rounded-2xl bg-white p-2.5 shadow-xs ring-1 ring-secondary-100"
                    >
                      <span
                        class="grid h-14 w-full place-items-center rounded-xl bg-linear-to-br"
                        :class="product.tileClass"
                      >
                        <UIcon :name="product.icon" class="size-8" />
                      </span>
                      <span class="mt-2 block truncate text-[10px] leading-tight font-bold text-secondary-950">
                        {{ product.name }}
                      </span>
                      <span class="mt-1 flex items-center justify-between">
                        <span class="text-[10px] font-extrabold text-primary-700">{{ product.priceLabel }}</span>
                        <span class="grid size-4 place-items-center rounded-md bg-primary-600 text-white">
                          <UIcon name="i-lucide-plus" class="size-2.5" />
                        </span>
                      </span>
                    </div>
                  </div>
                </div>

                <!-- Navigasi bawah -->
                <div class="mx-4 mb-4 flex items-center justify-around rounded-2xl bg-secondary-950 px-2 py-2.5 text-primary-200/60">
                  <UIcon name="i-lucide-house" class="size-4 text-primary-300" />
                  <UIcon name="i-lucide-layout-grid" class="size-4" />
                  <UIcon name="i-lucide-shopping-bag" class="size-4" />
                  <UIcon name="i-lucide-user-round" class="size-4" />
                </div>
              </div>
            </div>

            <!-- Lencana mengambang -->
            <span class="absolute -top-4 right-3 inline-flex rotate-2 items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2.5 text-xs font-extrabold text-secondary-950 shadow-xl shadow-secondary-950/40 ring-1 ring-secondary-900/5">
              <UIcon name="i-lucide-sparkles" class="size-4 text-primary-600" />
              {{ statusLabel }}
            </span>
            <span class="absolute -bottom-4 left-2 inline-flex -rotate-1 items-center gap-1.5 rounded-2xl bg-primary-500 px-3.5 py-2.5 text-xs font-extrabold text-white shadow-xl shadow-secondary-950/40">
              <UIcon name="i-lucide-smartphone" class="size-4" />
              {{ app.tagline }}
            </span>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
