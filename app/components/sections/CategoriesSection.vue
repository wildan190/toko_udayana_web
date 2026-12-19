<script setup lang="ts">
const { categories } = useHomeViewModel()
const { selectCategory } = useProductsViewModel()

function handleSelect(categoryId: string) {
  selectCategory(categoryId)
}
</script>

<template>
  <section id="kategori" class="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
    <UContainer>
      <SectionHeading
        eyebrow="Kategori Pilihan"
        eyebrow-icon="i-lucide-layout-grid"
        title="Satu tempat untuk semua kebutuhan dapur"
        description="Dari bahan pokok sampai perlengkapan rumah, pilih kategori untuk langsung melihat produk yang tersedia di katalog."
      />

      <div class="mt-12 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-4">
        <NuxtLink
          v-for="category in categories"
          :key="category.id"
          :to="{ path: '/', hash: '#produk' }"
          class="group relative flex flex-col overflow-hidden rounded-2xl border border-secondary-100 bg-white p-5 text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-secondary-900/10 sm:p-6"
          :aria-label="`Lihat produk kategori ${category.name}`"
          @click="handleSelect(category.id)"
        >
          <span
            class="pointer-events-none absolute -top-10 -right-10 size-28 rounded-full bg-primary-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden="true"
          />

          <span
            class="relative grid size-13 place-items-center rounded-2xl bg-linear-to-br ring-1 ring-black/5 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 sm:size-14"
            :class="category.tileClass"
          >
            <UIcon :name="category.icon" class="size-6.5 sm:size-7" />
          </span>

          <h3 class="relative mt-5 text-[15px] leading-snug font-bold text-secondary-950 sm:text-base">
            {{ category.name }}
          </h3>
          <p class="relative mt-2 hidden flex-1 text-[13px]/5.5 text-neutral-500 sm:block">
            {{ category.description }}
          </p>

          <span class="relative mt-4 inline-flex items-center justify-between gap-2 text-xs font-bold text-primary-700">
            <span>{{ category.productCount }} produk</span>
            <span class="grid size-7 place-items-center rounded-full bg-primary-50 transition-all duration-300 group-hover:bg-primary-500 group-hover:text-white">
              <UIcon name="i-lucide-arrow-right" class="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </span>
        </NuxtLink>
      </div>
    </UContainer>
  </section>
</template>
