<script setup lang="ts">
const { generalWhatsAppUrl } = useSiteViewModel()
</script>

<template>
  <a
    :href="generalWhatsAppUrl"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat Toko Sembako Udayana via WhatsApp"
    class="group fixed right-4 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-success-500 py-2.5 pr-3 pl-2.5 text-sm font-bold text-white shadow-xl shadow-secondary-950/25 ring-1 ring-white/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-success-600 sm:right-6 sm:bottom-6 sm:py-3 sm:pr-4 sm:pl-3"
  >
    <span class="grid size-8 place-items-center rounded-full bg-white/15 sm:size-9">
      <UIcon name="i-simple-icons-whatsapp" class="size-5" />
    </span>
    <span class="hidden sm:inline">Chat WhatsApp</span>
  </a>
</template>
