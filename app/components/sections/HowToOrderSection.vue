<script setup lang="ts">
const { orderSteps } = useHomeViewModel()
const { generalWhatsAppUrl } = useSiteViewModel()
</script>

<template>
  <section id="cara-pesan" class="scroll-mt-24 bg-linear-to-b from-primary-50/80 to-white py-16 sm:py-20 lg:py-24">
    <UContainer>
      <SectionHeading
        eyebrow="Cara Pesan"
        eyebrow-icon="i-lucide-message-circle"
        title="Empat langkah mudah belanja di Udayana"
        description="Website ini hanya etalase informasi. Untuk belanja, lihat katalog lalu hubungi toko via WhatsApp atau kunjungi langsung — tanpa akun dan tanpa transaksi online."
      />

      <ol class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="(step, index) in orderSteps"
          :key="step.step"
          class="relative flex flex-col rounded-3xl border border-secondary-100 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg hover:shadow-secondary-900/5 sm:p-7"
        >
          <div class="flex items-center justify-between">
            <span class="grid size-13 place-items-center rounded-2xl bg-secondary-950 text-primary-200 shadow-md shadow-secondary-950/20">
              <UIcon :name="step.icon" class="size-6" />
            </span>
            <span class="text-sm font-extrabold tracking-[0.18em] text-primary-500">
              {{ step.step }}
            </span>
          </div>

          <h3 class="mt-5 text-base font-bold text-secondary-950 sm:text-lg">
            {{ step.title }}
          </h3>
          <p class="mt-2 text-sm/6.5 text-neutral-600">
            {{ step.description }}
          </p>

          <span
            v-if="index < orderSteps.length - 1"
            class="absolute top-1/2 -right-3 z-10 hidden size-6 -translate-y-1/2 place-items-center rounded-full bg-white text-primary-600 shadow-md ring-1 ring-secondary-100 lg:grid"
            aria-hidden="true"
          >
            <UIcon name="i-lucide-arrow-right" class="size-3.5" />
          </span>
        </li>
      </ol>

      <div class="mt-10 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">
        <p class="text-sm font-medium text-neutral-600">
          Siap belanja kebutuhan hari ini?
        </p>
        <div class="flex flex-col gap-3 sm:flex-row">
          <UButton
            color="success"
            icon="i-simple-icons-whatsapp"
            label="Chat Toko via WhatsApp"
            :to="generalWhatsAppUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="justify-center rounded-xl font-bold"
          />
          <UButton
            color="secondary"
            variant="soft"
            icon="i-lucide-smartphone"
            label="Lihat Aplikasi Udayana Store"
            to="/#aplikasi"
            class="justify-center rounded-xl font-bold"
          />
        </div>
      </div>
    </UContainer>
  </section>
</template>
