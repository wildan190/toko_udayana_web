<script setup lang="ts">
import type { Product } from '#shared/models/product.model'
import { buildProductInquiryMessage, buildWhatsAppUrl } from '#shared/utils/site'

const props = defineProps<{
  product: Product
}>()

const imageFailed = ref(false)

watch(() => props.product.imageUrl, () => {
  imageFailed.value = false
})

const showImage = computed(() => Boolean(props.product.imageUrl) && !imageFailed.value)
const whatsappUrl = computed(() => buildWhatsAppUrl(buildProductInquiryMessage(props.product)))
</script>

<template>
  <article class="group flex h-full flex-col overflow-hidden rounded-2xl border border-secondary-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-secondary-900/10">
    <div
      class="relative flex h-48 items-center justify-center overflow-hidden bg-linear-to-br"
      :class="product.tileClass"
    >
      <div class="absolute -top-10 -right-8 size-32 rounded-full bg-white/45" aria-hidden="true" />
      <div class="absolute -bottom-12 -left-8 size-32 rounded-full bg-white/35" aria-hidden="true" />
      <div
        class="absolute inset-0 opacity-40"
        style="background-image: radial-gradient(currentColor 1px, transparent 1px); background-size: 16px 16px;"
        aria-hidden="true"
      />

      <div
        v-if="showImage"
        class="relative flex size-36 items-center justify-center rounded-2xl bg-white p-2.5 shadow-lg shadow-secondary-900/10 ring-1 ring-black/5 transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-105"
      >
        <img
          :src="product.imageUrl"
          :alt="`Foto produk ${product.name}`"
          width="144"
          height="144"
          loading="lazy"
          decoding="async"
          class="h-full w-full object-contain"
          @error="imageFailed = true"
        >
      </div>
      <UIcon
        v-else
        :name="product.icon"
        class="relative size-20 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
      />

      <span
        v-if="product.badge"
        class="absolute top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-sm"
        :class="product.badge.class"
      >
        {{ product.badge.label }}
      </span>
    </div>

    <div class="flex flex-1 flex-col p-4 sm:p-5">
      <p class="text-[10px] font-bold uppercase tracking-[0.14em] text-primary-700">
        {{ product.categoryName }}
      </p>
      <h3 class="mt-1.5 text-base leading-snug font-bold text-secondary-950">
        {{ product.name }}
      </h3>
      <p class="mt-1.5 line-clamp-2 text-sm/6 text-neutral-500">
        {{ product.description }}
      </p>

      <div class="mt-4 border-t border-secondary-50 pt-4">
        <p class="text-[11px] font-medium text-neutral-400">
          Harga estimasi
        </p>
        <p class="mt-0.5 text-xl font-extrabold tracking-tight text-secondary-950">
          {{ formatRupiah(product.price) }}
        </p>
      </div>

      <UButton
        block
        color="success"
        variant="soft"
        icon="i-simple-icons-whatsapp"
        label="Tanya Stok via WhatsApp"
        :to="whatsappUrl"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="`Tanya stok ${product.name} via WhatsApp`"
        class="mt-4 justify-center rounded-xl font-semibold"
      />
    </div>
  </article>
</template>
