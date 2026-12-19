<script setup lang="ts">
const { generalWhatsAppUrl, site } = useSiteViewModel()
</script>

<template>
  <section class="bg-white pb-16 sm:pb-20 lg:pb-24" aria-label="Ajakan menghubungi Toko Sembako Udayana">
    <UContainer>
      <div class="relative overflow-hidden rounded-[2rem] bg-linear-to-br from-secondary-950 via-secondary-900 to-primary-900 px-6 py-12 text-white shadow-2xl shadow-secondary-950/20 sm:px-10 sm:py-14 lg:px-16">
        <div class="pointer-events-none absolute inset-0" aria-hidden="true">
          <div class="absolute -top-24 -right-16 size-80 rounded-full bg-primary-400/25 blur-3xl" />
          <div class="absolute -bottom-28 -left-10 size-72 rounded-full bg-primary-500/20 blur-3xl" />
          <UIcon name="i-lucide-wheat" class="absolute -right-6 -bottom-8 size-56 text-white/5 sm:size-64" />
        </div>

        <div class="relative grid items-center gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <div class="text-center lg:text-left">
            <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-primary-100 uppercase">
              <UIcon name="i-lucide-sparkles" class="size-3.5 text-primary-300" />
              Belanja Lebih Mudah
            </span>
            <h2 class="mt-5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-balance sm:text-4xl">
              Kebutuhan dapur hari ini, cukup satu chat via WhatsApp.
            </h2>
            <p class="mx-auto mt-4 max-w-xl text-sm/7 text-primary-100/75 sm:text-base/7 lg:mx-0">
              Kirim daftar belanja Anda ke {{ site.name }}. Kami bantu cek stok, harga terbaru, dan opsi pengambilan atau pengiriman di area Denpasar.
            </p>
          </div>

          <div class="flex flex-col gap-3 sm:flex-row sm:justify-center lg:flex-col lg:justify-end xl:flex-row">
            <UButton
              size="xl"
              color="success"
              icon="i-simple-icons-whatsapp"
              label="Pesan via WhatsApp"
              :to="generalWhatsAppUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="justify-center rounded-xl px-6 font-bold shadow-lg shadow-secondary-950/40"
            />
            <UButton
              size="xl"
              color="neutral"
              variant="outline"
              icon="i-lucide-shopping-basket"
              label="Lihat Katalog"
              to="/#produk"
              class="justify-center rounded-xl border-white/25 bg-white/5 px-6 font-semibold text-white hover:bg-white/10"
            />
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
