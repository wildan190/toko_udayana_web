<script setup lang="ts">
withDefaults(defineProps<{
  eyebrow?: string
  eyebrowIcon?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
}>(), {
  eyebrow: '',
  eyebrowIcon: 'i-lucide-sparkles',
  description: '',
  align: 'center',
  tone: 'light'
})
</script>

<template>
  <div :class="align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'">
    <span
      v-if="eyebrow"
      class="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em]"
      :class="tone === 'dark'
        ? 'bg-white/10 text-primary-100 ring-1 ring-white/15'
        : 'bg-primary-50 text-primary-700 ring-1 ring-primary-100'"
    >
      <UIcon :name="eyebrowIcon" class="size-3.5" />
      {{ eyebrow }}
    </span>

    <h2
      class="mt-4 text-3xl font-extrabold leading-[1.15] tracking-[-0.025em] text-balance sm:text-4xl"
      :class="tone === 'dark' ? 'text-white' : 'text-secondary-950'"
    >
      <slot name="title">
        {{ title }}
      </slot>
    </h2>

    <p
      v-if="description || $slots.description"
      class="mt-4 text-[15px]/7 text-pretty sm:text-base/7"
      :class="[
        tone === 'dark' ? 'text-primary-100/80' : 'text-neutral-600',
        align === 'center' ? 'mx-auto max-w-2xl' : ''
      ]"
    >
      <slot name="description">
        {{ description }}
      </slot>
    </p>

    <slot />
  </div>
</template>
