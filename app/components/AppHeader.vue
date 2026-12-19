<script setup lang="ts">
const { site, generalWhatsAppUrl } = useSiteViewModel()

const mobileOpen = ref(false)

const headerNavItems = computed(() => site.navItems.map(item => ({
  label: item.label,
  to: item.to,
  active: false as const
})))

const mobileNavItems = computed(() => site.navItems.map(item => ({
  label: item.label,
  to: item.to,
  active: false as const
})))
</script>

<template>
  <div>
    <!-- Top bar informasi toko -->
    <div class="relative z-40 bg-secondary-950 text-primary-100">
      <UContainer class="flex h-9 items-center justify-between gap-4 text-[11px] font-medium sm:text-xs">
        <div class="flex min-w-0 items-center gap-2">
          <UIcon name="i-lucide-clock" class="size-3.5 shrink-0 text-primary-300" />
          <span class="truncate">{{ site.hours.summary }}</span>
          <span class="hidden text-primary-300/50 sm:inline" aria-hidden="true">•</span>
          <span class="hidden text-primary-100/70 sm:inline">Sabtu &amp; Minggu tutup</span>
        </div>

        <div class="flex shrink-0 items-center gap-4">
          <a
            :href="site.maps.url"
            target="_blank"
            rel="noopener noreferrer"
            class="hidden items-center gap-1.5 transition-colors hover:text-white md:inline-flex"
          >
            <UIcon name="i-lucide-map-pin" class="size-3.5 text-primary-300" />
            Jl. P.B. Sudirman No. 57, Denpasar
          </a>
          <a
            :href="site.phone.href"
            class="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <UIcon name="i-lucide-phone" class="size-3.5 text-primary-300" />
            {{ site.phone.display }}
          </a>
        </div>
      </UContainer>
    </div>

    <!-- Header utama dengan Nuxt UI UHeader -->
    <UHeader
      v-model:open="mobileOpen"
      title="Toko Sembako Udayana"
      to="/"
      :ui="{
        root: 'bg-white/90 backdrop-blur-md border-b border-secondary-100',
        container: 'sm:px-6 lg:px-8'
      }"
    >
      <template #left>
        <AppLogo />
      </template>

      <UNavigationMenu
        :items="headerNavItems"
        orientation="horizontal"
        color="neutral"
        :ui="{
          link: 'px-3 py-2 text-sm font-semibold text-secondary-800 hover:text-secondary-950'
        }"
      />

      <template #right>
        <UButton
          color="secondary"
          variant="soft"
          icon="i-lucide-smartphone"
          label="Aplikasi"
          to="/#aplikasi"
          class="hidden rounded-xl font-semibold sm:inline-flex"
        />

        <UButton
          color="secondary"
          variant="soft"
          icon="i-lucide-smartphone"
          square
          to="/#aplikasi"
          class="rounded-xl sm:hidden"
          aria-label="Buka bagian aplikasi Udayana Store"
        />

        <UButton
          color="success"
          icon="i-simple-icons-whatsapp"
          label="WhatsApp"
          :to="generalWhatsAppUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden rounded-xl font-semibold md:inline-flex"
        />
      </template>

      <template #body>
        <div class="flex min-h-[calc(100vh-8rem)] flex-col gap-6" @click="mobileOpen = false">
          <UNavigationMenu
            :items="mobileNavItems"
            orientation="vertical"
            color="neutral"
            variant="pill"
            :ui="{
              link: 'w-full px-4 py-3 text-base font-semibold text-secondary-900'
            }"
          />

          <div class="mt-auto space-y-4 border-t border-secondary-100 pt-6">
            <div class="grid grid-cols-2 gap-3">
              <UButton
                block
                size="lg"
                color="secondary"
                variant="soft"
                icon="i-lucide-smartphone"
                label="Aplikasi"
                to="/#aplikasi"
                class="justify-center rounded-xl font-semibold"
              />
              <UButton
                block
                size="lg"
                color="success"
                icon="i-simple-icons-whatsapp"
                label="WhatsApp"
                :to="generalWhatsAppUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="justify-center rounded-xl font-semibold"
              />
            </div>
            <div class="space-y-1 text-center text-xs/5 text-neutral-500">
              <p>{{ site.hours.summary }}</p>
              <p>{{ site.address.short }}</p>
            </div>
          </div>
        </div>
      </template>
    </UHeader>
  </div>
</template>
