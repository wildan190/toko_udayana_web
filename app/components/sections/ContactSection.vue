<script setup lang="ts">
const { site, generalWhatsAppUrl } = useSiteViewModel()
const { form, errors, submit, reset } = useContactViewModel()

function handleSubmit() {
  if (submit()) {
    reset()
  }
}
</script>

<template>
  <section id="kontak" class="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
    <UContainer>
      <SectionHeading
        eyebrow="Hubungi Kami"
        eyebrow-icon="i-lucide-map-pin"
        title="Kunjungi toko atau kirim pesan"
        description="Kami berada di Jl. P.B. Sudirman, Dauh Puri, Denpasar Barat. Datang langsung saat jam buka, atau hubungi kami lebih dulu via WhatsApp."
      />

      <div class="mt-12 grid gap-6 lg:grid-cols-5 lg:gap-8">
        <!-- Peta lokasi -->
        <div class="flex flex-col overflow-hidden rounded-3xl border border-secondary-100 bg-white shadow-lg shadow-secondary-900/5 lg:col-span-3">
          <div class="relative min-h-[340px] flex-1 sm:min-h-[400px]">
            <iframe
              :src="site.maps.embedUrl"
              :title="`Peta lokasi ${site.name} di Google Maps`"
              class="absolute inset-0 size-full border-0"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
            />
          </div>
          <div class="flex flex-col gap-4 border-t border-secondary-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div class="flex items-start gap-3">
              <span class="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-700">
                <UIcon name="i-lucide-map-pin" class="size-5" />
              </span>
              <div>
                <p class="text-sm font-bold text-secondary-950">
                  {{ site.name }}
                </p>
                <p class="mt-1 text-sm/6 text-neutral-600">
                  {{ site.address.full }}
                </p>
              </div>
            </div>
            <UButton
              color="primary"
              icon="i-lucide-navigation"
              label="Petunjuk Arah"
              :to="site.maps.directionsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="shrink-0 justify-center rounded-xl font-semibold"
            />
          </div>
        </div>

        <!-- Kartu informasi kontak -->
        <div class="flex flex-col gap-4 lg:col-span-2">
          <div class="flex items-start gap-4 rounded-2xl border border-secondary-100 bg-white p-5 shadow-xs transition-colors hover:border-primary-200 sm:p-6">
            <span class="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary-50 text-primary-700">
              <UIcon name="i-lucide-phone" class="size-5.5" />
            </span>
            <div class="min-w-0 flex-1">
              <h3 class="text-sm font-bold text-secondary-950">
                Telepon &amp; WhatsApp
              </h3>
              <a
                :href="site.phone.href"
                class="mt-1.5 block text-base font-extrabold tracking-tight text-secondary-950 transition-colors hover:text-primary-700"
              >
                {{ site.phone.display }}
              </a>
              <p class="mt-1 text-xs/5 text-neutral-500">
                Pesan via WhatsApp untuk respons lebih cepat.
              </p>
              <UButton
                color="success"
                variant="soft"
                size="sm"
                icon="i-simple-icons-whatsapp"
                label="Chat WhatsApp"
                :to="generalWhatsAppUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-3 rounded-lg font-bold"
              />
            </div>
          </div>

          <div class="flex items-start gap-4 rounded-2xl border border-secondary-100 bg-white p-5 shadow-xs sm:p-6">
            <span class="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary-50 text-primary-700">
              <UIcon name="i-lucide-clock" class="size-5.5" />
            </span>
            <div class="min-w-0 flex-1">
              <h3 class="text-sm font-bold text-secondary-950">
                Jam Buka
              </h3>
              <dl class="mt-2 space-y-2">
                <div
                  v-for="row in site.hours.display"
                  :key="row.day"
                  class="flex items-center justify-between gap-3 text-sm"
                >
                  <dt class="text-neutral-600">
                    {{ row.day }}
                  </dt>
                  <dd
                    class="rounded-lg px-2.5 py-1 text-xs font-bold"
                    :class="row.closed ? 'bg-error-50 text-error-700' : 'bg-success-50 text-success-700'"
                  >
                    {{ row.hours }}
                  </dd>
                </div>
              </dl>
              <p class="mt-3 text-xs/5 text-neutral-500">
                Hari libur nasional tutup. Konfirmasi jadwal via WhatsApp sebelum berkunjung.
              </p>
            </div>
          </div>

          <div class="flex items-start gap-4 rounded-2xl border border-secondary-100 bg-primary-50/60 p-5 sm:p-6">
            <span class="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-primary-700 shadow-xs">
              <UIcon name="i-lucide-store" class="size-5.5" />
            </span>
            <div class="min-w-0 flex-1">
              <h3 class="text-sm font-bold text-secondary-950">
                Belanja Langsung di Toko
              </h3>
              <p class="mt-1.5 text-sm/6 text-neutral-600">
                Ingin melihat langsung produk yang tersedia? Silakan datang ke toko pada jam buka. Untuk jumlah banyak, pesan dulu via WhatsApp agar stok disiapkan.
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Formulir pesan cepat -->
      <div class="mt-8 grid gap-8 rounded-3xl border border-secondary-100 bg-linear-to-br from-primary-50/80 via-white to-secondary-50 p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:p-10">
        <div>
          <span class="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-primary-700 uppercase ring-1 ring-primary-100">
            <UIcon name="i-lucide-send" class="size-3.5" />
            Pesan Cepat
          </span>
          <h3 class="mt-4 text-2xl font-extrabold tracking-tight text-secondary-950">
            Tulis pesan Anda di sini
          </h3>
          <p class="mt-3 text-sm/6.5 text-neutral-600">
            Isi nama dan kebutuhan Anda, lalu klik tombol kirim. Pesan akan otomatis tersusun dan diteruskan ke WhatsApp toko — formulir ini tidak menyimpan data Anda di website.
          </p>
          <ul class="mt-5 space-y-2.5 text-sm text-secondary-700">
            <li class="flex items-center gap-2.5">
              <UIcon name="i-lucide-circle-check" class="size-4.5 text-primary-600" />
              Tanpa akun, tanpa biaya
            </li>
            <li class="flex items-center gap-2.5">
              <UIcon name="i-lucide-circle-check" class="size-4.5 text-primary-600" />
              Langsung terhubung ke admin toko
            </li>
            <li class="flex items-center gap-2.5">
              <UIcon name="i-lucide-circle-check" class="size-4.5 text-primary-600" />
              Cocok untuk tanya stok &amp; pesanan borongan
            </li>
          </ul>
        </div>

        <form class="space-y-4" novalidate @submit.prevent="handleSubmit">
          <div class="grid gap-4 sm:grid-cols-2">
            <UFormField label="Nama" name="name" :error="errors.name" required>
              <UInput
                v-model="form.name"
                placeholder="Nama Anda"
                size="lg"
                autocomplete="name"
                class="w-full"
                :ui="{ base: 'rounded-xl bg-white ring-secondary-200' }"
              />
            </UFormField>
            <UFormField label="No. WhatsApp (opsional)" name="phone" :error="errors.phone">
              <UInput
                v-model="form.phone"
                placeholder="Contoh: 0812xxxx"
                size="lg"
                type="tel"
                autocomplete="tel"
                class="w-full"
                :ui="{ base: 'rounded-xl bg-white ring-secondary-200' }"
              />
            </UFormField>
          </div>

          <UFormField label="Pesan" name="message" :error="errors.message" required>
            <UTextarea
              v-model="form.message"
              placeholder="Contoh: Halo, apakah beras premium 5 kg tersedia? Saya butuh 2 karung untuk dikirim ke area Denpasar Barat."
              :rows="4"
              size="lg"
              class="w-full"
              :ui="{ base: 'rounded-xl bg-white ring-secondary-200' }"
            />
          </UFormField>

          <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p class="text-xs/5 text-neutral-500">
              Dengan mengirim, Anda akan diarahkan ke WhatsApp dengan pesan terisi otomatis.
            </p>
            <UButton
              type="submit"
              size="lg"
              color="success"
              icon="i-simple-icons-whatsapp"
              label="Kirim Pesan via WhatsApp"
              class="shrink-0 justify-center rounded-xl font-bold"
            />
          </div>
        </form>
      </div>
    </UContainer>
  </section>
</template>
