<script setup lang="ts">
withDefaults(defineProps<{
  tone?: 'dark' | 'light'
}>(), {
  tone: 'dark'
})
</script>

<template>
  <NuxtLink
    to="/"
    class="group inline-flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-500"
    aria-label="Toko Sembako Udayana — kembali ke beranda"
  >
    <span
      class="grid size-11 shrink-0 place-items-center rounded-2xl bg-white p-1 ring-1 transition-transform duration-300 group-hover:-rotate-3"
      :class="tone === 'light'
        ? 'shadow-lg shadow-secondary-950/40 ring-white/25'
        : 'shadow-md shadow-primary-900/10 ring-primary-100'"
    >
      <img
        src="/images/logo-emblem.png"
        alt=""
        width="368"
        height="384"
        class="size-full object-contain"
        aria-hidden="true"
      >
    </span>
    <span class="flex min-w-0 flex-col leading-none">
      <span
        class="text-[10px] font-bold uppercase tracking-[0.18em]"
        :class="tone === 'light' ? 'text-primary-300' : 'text-primary-700'"
      >
        Toko Sembako
      </span>
      <span
        class="mt-1 text-[19px] font-extrabold tracking-tight"
        :class="tone === 'light' ? 'text-white' : 'text-secondary-950'"
      >
        Udayana
      </span>
    </span>
  </NuxtLink>
</template>
