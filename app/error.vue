<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const isNotFound = computed(() => props.error.statusCode === 404)

useSeoMeta({
  title: isNotFound.value ? 'Halaman Tidak Ditemukan | Toko Sembako Udayana' : 'Terjadi Kesalahan | Toko Sembako Udayana',
  robots: 'noindex, follow'
})

function backToHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <UApp>
    <div class="flex min-h-screen flex-col bg-linear-to-b from-primary-50/70 via-white to-white text-secondary-950">
      <header class="border-b border-secondary-100 bg-white/85 backdrop-blur-md">
        <UContainer class="flex h-18 items-center justify-between">
          <AppLogo />
          <UButton
            color="secondary"
            variant="soft"
            icon="i-lucide-house"
            label="Beranda"
            to="/"
            class="rounded-xl font-semibold"
          />
        </UContainer>
      </header>

      <main class="flex flex-1 items-center py-16 sm:py-24">
        <UContainer class="text-center">
          <p class="text-7xl font-extrabold tracking-tight text-primary-500 sm:text-8xl">
            {{ error.statusCode || 500 }}
          </p>
          <h1 class="mt-4 text-2xl font-extrabold tracking-tight text-secondary-950 sm:text-3xl">
            {{ isNotFound ? 'Halaman tidak ditemukan' : 'Terjadi kesalahan' }}
          </h1>
          <p class="mx-auto mt-3 max-w-md text-sm/6.5 text-neutral-600">
            {{ isNotFound
              ? 'Halaman yang Anda cari mungkin sudah dipindahkan atau tidak tersedia. Silakan kembali ke beranda untuk melihat katalog sembako kami.'
              : 'Maaf, terjadi kendala saat memuat halaman. Silakan muat ulang atau kembali ke beranda.' }}
          </p>
          <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <UButton
              size="lg"
              color="primary"
              icon="i-lucide-house"
              label="Kembali ke Beranda"
              class="justify-center rounded-xl font-bold"
              @click="backToHome"
            />
            <UButton
              size="lg"
              color="success"
              variant="soft"
              icon="i-simple-icons-whatsapp"
              label="Chat WhatsApp"
              :to="buildWhatsAppUrl(buildGeneralWhatsAppMessage())"
              target="_blank"
              rel="noopener noreferrer"
              class="justify-center rounded-xl font-bold"
            />
          </div>
        </UContainer>
      </main>
    </div>
  </UApp>
</template>
