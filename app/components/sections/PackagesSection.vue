<script setup lang="ts">
const { packages } = usePackagesViewModel()
</script>

<template>
  <section id="paket" class="relative scroll-mt-24 overflow-hidden bg-secondary-950 py-16 text-white sm:py-20 lg:py-24">
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <div class="absolute -top-24 right-0 size-[28rem] rounded-full bg-primary-500/25 blur-3xl" />
      <div class="absolute -bottom-32 -left-20 size-[26rem] rounded-full bg-primary-400/15 blur-3xl" />
      <div
        class="absolute inset-0 opacity-[0.06]"
        style="background-image: radial-gradient(#fff 1.2px, transparent 1.2px); background-size: 26px 26px;"
      />
    </div>

    <UContainer class="relative">
      <SectionHeading
        tone="dark"
        eyebrow="Paket Hemat"
        eyebrow-icon="i-lucide-package-open"
        title="Belanja lebih hemat dengan paket sembako pilihan"
        description="Paket sudah disusun untuk kebutuhan harian, keluarga, hingga usaha. Isi paket masih bisa disesuaikan — tanyakan langsung via WhatsApp."
      />

      <div class="mt-14 grid items-stretch gap-8 md:mt-12 md:grid-cols-3 md:gap-5 lg:gap-7">
        <article
          v-for="productPackage in packages"
          :key="productPackage.id"
          class="relative flex h-full flex-col rounded-3xl p-6 sm:p-7"
          :class="productPackage.featured
            ? 'bg-white text-secondary-950 shadow-2xl shadow-secondary-950/50 ring-2 ring-primary-400 md:-translate-y-4'
            : 'bg-white/5 text-white ring-1 ring-white/15 backdrop-blur-sm'"
        >
          <span
            v-if="productPackage.featured"
            class="absolute -top-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-primary-400 px-4 py-1.5 text-[11px] font-extrabold tracking-[0.12em] whitespace-nowrap text-secondary-950 uppercase shadow-lg"
          >
            <UIcon name="i-lucide-sparkles" class="size-3.5" />
            Paling Lengkap
          </span>

          <div class="flex items-start justify-between gap-3">
            <span
              class="grid size-14 place-items-center rounded-2xl ring-1 ring-black/5"
              :class="productPackage.iconClass"
            >
              <UIcon :name="productPackage.icon" class="size-7" />
            </span>
            <span
              v-if="productPackage.saving"
              class="rounded-full bg-success-50 px-3 py-1.5 text-[11px] font-bold text-success-700 ring-1 ring-success-200"
            >
              {{ productPackage.saving }}
            </span>
          </div>

          <h3 class="mt-5 text-xl font-extrabold tracking-tight sm:text-2xl">
            {{ productPackage.name }}
          </h3>
          <p
            class="mt-2 text-sm/6"
            :class="productPackage.featured ? 'text-neutral-600' : 'text-primary-100/70'"
          >
            {{ productPackage.description }}
          </p>

          <div class="mt-6">
            <p
              v-if="productPackage.priceNote"
              class="text-xs font-semibold tracking-wide text-primary-200 uppercase"
            >
              {{ productPackage.priceNote }}
            </p>
            <p class="mt-1 flex items-baseline gap-1.5">
              <span
                class="text-4xl font-extrabold tracking-tight"
                :class="productPackage.featured ? 'text-secondary-950' : 'text-white'"
              >
                {{ productPackage.priceLabel }}
              </span>
              <span
                class="text-xs font-medium"
                :class="productPackage.featured ? 'text-neutral-500' : 'text-primary-100/60'"
              >
                estimasi
              </span>
            </p>
          </div>

          <div
            class="my-6 h-px w-full"
            :class="productPackage.featured ? 'bg-secondary-100' : 'bg-white/10'"
            aria-hidden="true"
          />

          <p
            class="text-[11px] font-bold tracking-[0.14em] uppercase"
            :class="productPackage.featured ? 'text-primary-700' : 'text-primary-300'"
          >
            Isi paket
          </p>
          <ul class="mt-3 flex-1 space-y-2.5 text-sm">
            <li
              v-for="item in productPackage.items"
              :key="item"
              class="flex items-start gap-2.5"
              :class="productPackage.featured ? 'text-secondary-800' : 'text-primary-50/85'"
            >
              <UIcon
                name="i-lucide-circle-check"
                class="mt-0.5 size-4.5 shrink-0"
                :class="productPackage.featured ? 'text-primary-600' : 'text-primary-300'"
              />
              <span>{{ item }}</span>
            </li>
          </ul>

          <UButton
            block
            size="lg"
            color="success"
            :variant="productPackage.featured ? 'solid' : 'soft'"
            icon="i-simple-icons-whatsapp"
            :label="productPackage.ctaLabel"
            :to="productPackage.whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-7 justify-center rounded-xl font-bold"
          />
        </article>
      </div>

      <p class="mx-auto mt-8 flex max-w-2xl items-start justify-center gap-2 text-center text-xs/5 text-primary-100/60">
        <UIcon name="i-lucide-info" class="mt-0.5 size-4 shrink-0 text-primary-300" />
        <span>Harga paket adalah estimasi. Isi paket, ketersediaan stok, dan total akhir dikonfirmasi oleh toko melalui WhatsApp.</span>
      </p>
    </UContainer>
  </section>
</template>
