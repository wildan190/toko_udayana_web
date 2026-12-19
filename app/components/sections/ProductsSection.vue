<script setup lang="ts">
const {
  activeCategory,
  searchQuery,
  categoryOptions,
  visibleProducts,
  hasMore,
  hasActiveFilter,
  resultCount,
  totalCount,
  selectCategory,
  resetFilters,
  showAllProducts
} = useProductsViewModel()
</script>

<template>
  <section
    id="produk"
    class="scroll-mt-24 bg-linear-to-b from-white via-primary-50/70 to-white py-16 sm:py-20 lg:py-24"
  >
    <UContainer>
      <SectionHeading
        eyebrow="Katalog Produk"
        eyebrow-icon="i-lucide-shopping-basket"
        title="Temukan kebutuhan dapur untuk keluarga Anda"
        description="Cari produk atau pilih kategori untuk melihat estimasi harga. Halaman ini hanya etalase informasi — untuk cek stok dan belanja, hubungi toko via WhatsApp atau kunjungi langsung."
      />

      <!-- Pencarian & filter kategori -->
      <div class="mx-auto mt-10 max-w-4xl">
        <div class="rounded-2xl border border-secondary-100 bg-white p-3 shadow-lg shadow-secondary-900/5 sm:p-4">
          <UInput
            v-model="searchQuery"
            size="lg"
            icon="i-lucide-search"
            placeholder="Cari produk, misalnya: beras, minyak, telur…"
            aria-label="Cari produk sembako"
            class="w-full"
            :ui="{
              base: 'rounded-xl bg-primary-50/50 ring-secondary-200 focus-visible:ring-2 focus-visible:ring-primary-500'
            }"
          >
            <template v-if="searchQuery" #trailing>
              <UButton
                icon="i-lucide-x"
                color="neutral"
                variant="ghost"
                size="xs"
                square
                aria-label="Hapus kata pencarian"
                @click="searchQuery = ''"
              />
            </template>
          </UInput>

          <div class="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter kategori produk">
            <button
              v-for="option in categoryOptions"
              :key="option.id"
              type="button"
              :aria-pressed="activeCategory === option.id"
              class="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200 sm:text-[13px]"
              :class="activeCategory === option.id
                ? 'bg-secondary-950 text-white shadow-md shadow-secondary-950/20'
                : 'bg-primary-50/70 text-secondary-700 ring-1 ring-secondary-100 hover:bg-primary-100 hover:text-secondary-950'"
              @click="selectCategory(option.id)"
            >
              <UIcon :name="option.icon" class="size-3.5" />
              {{ option.label }}
            </button>
          </div>
        </div>
      </div>

      <!-- Info hasil -->
      <div class="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p class="text-sm text-neutral-600">
          Menampilkan
          <strong class="font-bold text-secondary-950">{{ visibleProducts.length }}</strong>
          dari
          <strong class="font-bold text-secondary-950">{{ resultCount }}</strong>
          produk
          <span v-if="!hasActiveFilter && totalCount > resultCount" class="text-neutral-400">({{ totalCount }} total)</span>
        </p>
        <UButton
          v-if="hasActiveFilter"
          icon="i-lucide-x"
          color="primary"
          variant="ghost"
          size="xs"
          label="Reset pencarian & filter"
          class="self-start font-semibold"
          @click="resetFilters"
        />
      </div>

      <!-- Grid produk -->
      <div
        v-if="visibleProducts.length > 0"
        class="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        <ProductCard
          v-for="product in visibleProducts"
          :key="product.id"
          :product="product"
        />
      </div>

      <!-- Hasil kosong -->
      <div
        v-else
        class="mt-5 flex flex-col items-center rounded-3xl border border-dashed border-secondary-200 bg-white px-6 py-14 text-center"
      >
        <span class="grid size-18 place-items-center rounded-3xl bg-primary-50 text-primary-600">
          <UIcon name="i-lucide-package-search" class="size-8" />
        </span>
        <h3 class="mt-5 text-lg font-bold text-secondary-950">
          Produk tidak ditemukan
        </h3>
        <p class="mt-2 max-w-md text-sm/6 text-neutral-500">
          Belum ada produk yang cocok dengan pencarian Anda. Coba kata kunci lain, atau tanyakan langsung ketersediaannya via WhatsApp.
        </p>
        <UButton
          color="primary"
          icon="i-lucide-layout-grid"
          label="Lihat semua produk"
          class="mt-6 rounded-xl font-semibold"
          @click="resetFilters"
        />
      </div>

      <!-- Tampilkan semua -->
      <div v-if="hasMore" class="mt-10 flex justify-center">
        <UButton
          color="secondary"
          variant="soft"
          size="lg"
          trailing-icon="i-lucide-arrow-down"
          :label="`Tampilkan semua produk (${resultCount})`"
          class="rounded-xl px-6 font-bold"
          @click="showAllProducts"
        />
      </div>

      <p class="mx-auto mt-8 flex max-w-2xl items-start justify-center gap-2 text-center text-xs/5 text-neutral-500">
        <UIcon name="i-lucide-info" class="mt-0.5 size-4 shrink-0 text-primary-600" />
        <span>Harga dan ketersediaan produk di atas adalah estimasi. Website ini tidak memproses transaksi; harga terbaru, stok, dan opsi pengambilan atau pengiriman dikonfirmasi langsung oleh admin toko via WhatsApp.</span>
      </p>
    </UContainer>
  </section>
</template>
