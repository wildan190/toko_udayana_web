<script setup lang="ts">
const { features } = useHomeViewModel()
</script>

<template>
  <section id="keunggulan" class="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
    <UContainer>
      <SectionHeading
        eyebrow="Kenapa Toko Udayana?"
        eyebrow-icon="i-lucide-heart-handshake"
        title="Belanja kebutuhan harian jadi lebih tenang"
        description="Kami mengutamakan produk yang lengkap, harga yang bersahabat, dan pelayanan yang membuat Anda nyaman berbelanja."
      />

      <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(feature, index) in features"
          :key="feature.title"
          class="group relative flex flex-col rounded-2xl border border-secondary-100 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-secondary-900/10 sm:p-7"
        >
          <span
            class="absolute top-6 right-6 text-4xl leading-none font-extrabold tracking-tight text-secondary-50 transition-colors duration-300 group-hover:text-primary-100"
            aria-hidden="true"
          >
            {{ String(index + 1).padStart(2, '0') }}
          </span>

          <span
            class="grid size-13 place-items-center rounded-2xl ring-1 ring-black/5 transition-transform duration-300 group-hover:-rotate-6"
            :class="feature.tileClass"
          >
            <UIcon :name="feature.icon" class="size-6.5" />
          </span>

          <h3 class="mt-5 text-lg font-bold text-secondary-950">
            {{ feature.title }}
          </h3>
          <p class="mt-2.5 text-sm/6.5 text-neutral-600">
            {{ feature.description }}
          </p>
        </article>
      </div>
    </UContainer>
  </section>
</template>
