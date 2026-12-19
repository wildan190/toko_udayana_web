<script setup lang="ts">
import { privacySections } from '#shared/models/content.model'
import { formatDateId } from '#shared/utils/site'

const { site, generalWhatsAppUrl } = useSiteViewModel()
const updatedAtLabel = formatDateId(site.seo.updatedAt)
</script>

<template>
  <div>
    <!-- Header halaman -->
    <section class="relative overflow-hidden bg-secondary-950 pt-12 pb-16 text-white sm:pt-16 sm:pb-20">
      <div class="pointer-events-none absolute inset-0" aria-hidden="true">
        <div class="absolute inset-0 bg-linear-to-br from-secondary-950 via-secondary-900 to-secondary-950" />
        <div class="absolute -top-24 right-0 size-96 rounded-full bg-primary-500/25 blur-3xl" />
        <div class="absolute -bottom-32 -left-16 size-80 rounded-full bg-primary-400/15 blur-3xl" />
      </div>

      <UContainer class="relative">
        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs font-medium text-primary-100/70">
          <NuxtLink to="/" class="inline-flex items-center gap-1.5 transition-colors hover:text-white">
            <UIcon name="i-lucide-house" class="size-3.5" />
            Beranda
          </NuxtLink>
          <UIcon name="i-lucide-chevron-down" class="size-3.5 -rotate-90" aria-hidden="true" />
          <span class="text-primary-100" aria-current="page">Kebijakan Privasi</span>
        </nav>

        <div class="mt-8 max-w-3xl">
          <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.16em] text-primary-100 uppercase">
            <UIcon name="i-lucide-shield-check" class="size-3.5 text-primary-300" />
            Informasi Legal
          </span>
          <h1 class="mt-5 text-3xl leading-[1.12] font-extrabold tracking-[-0.025em] text-balance sm:text-4xl lg:text-5xl">
            Kebijakan Privasi
          </h1>
          <p class="mt-4 max-w-2xl text-base/7 text-primary-100/75">
            Kami menghargai kepercayaan Anda. Halaman ini menjelaskan bagaimana {{ site.name }} menangani informasi saat Anda menggunakan website, layanan WhatsApp, dan peta lokasi.
          </p>
          <p class="mt-5 inline-flex items-center gap-2 text-xs text-primary-100/65">
            <UIcon name="i-lucide-clock" class="size-4 text-primary-300" />
            Terakhir diperbarui: {{ updatedAtLabel }}
          </p>
        </div>
      </UContainer>
    </section>

    <!-- Isi kebijakan -->
    <section class="bg-linear-to-b from-white via-primary-50/50 to-white py-14 sm:py-18 lg:py-20">
      <UContainer>
        <div class="grid items-start gap-8 lg:grid-cols-[0.72fr_1.6fr] lg:gap-12">
          <!-- Daftar isi -->
          <aside class="lg:sticky lg:top-28">
            <div class="rounded-3xl border border-secondary-100 bg-white p-6 shadow-xs">
              <p class="text-xs font-bold tracking-[0.16em] text-primary-700 uppercase">
                Daftar Isi
              </p>
              <ol class="mt-4 space-y-1">
                <li v-for="(section, index) in privacySections" :key="section.id">
                  <a
                    :href="`#${section.id}`"
                    class="flex items-start gap-3 rounded-xl px-2.5 py-2 text-sm/5.5 font-medium text-secondary-700 transition-colors hover:bg-primary-50 hover:text-primary-800"
                  >
                    <span class="mt-0.5 w-5 shrink-0 text-right text-xs font-bold text-primary-500">{{ index + 1 }}.</span>
                    <span>{{ section.title }}</span>
                  </a>
                </li>
              </ol>
            </div>
          </aside>

          <!-- Konten -->
          <div class="space-y-5">
            <article
              v-for="(section, index) in privacySections"
              :id="section.id"
              :key="section.id"
              class="scroll-mt-28 rounded-3xl border border-secondary-100 bg-white p-6 shadow-xs sm:p-8"
            >
              <div class="flex items-center gap-4">
                <span class="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary-50 text-primary-700">
                  <UIcon :name="section.icon" class="size-5.5" />
                </span>
                <div>
                  <p class="text-[11px] font-bold tracking-[0.14em] text-primary-600 uppercase">
                    Bagian {{ index + 1 }}
                  </p>
                  <h2 class="mt-0.5 text-xl font-extrabold tracking-tight text-secondary-950">
                    {{ section.title }}
                  </h2>
                </div>
              </div>

              <div class="mt-5 space-y-3.5">
                <p
                  v-for="(paragraph, paragraphIndex) in section.paragraphs"
                  :key="paragraphIndex"
                  class="text-sm/7 text-neutral-600 sm:text-[15px]/7.5"
                >
                  {{ paragraph }}
                </p>

                <ul v-if="section.list" class="space-y-2.5 rounded-2xl bg-primary-50/60 p-4 ring-1 ring-primary-100/70 sm:p-5">
                  <li
                    v-for="item in section.list"
                    :key="item"
                    class="flex items-start gap-2.5 text-sm/6.5 text-secondary-800"
                  >
                    <UIcon name="i-lucide-circle-check" class="mt-0.5 size-4.5 shrink-0 text-primary-600" />
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>
            </article>

            <!-- Kontak -->
            <article class="relative overflow-hidden rounded-3xl bg-secondary-950 p-6 text-white sm:p-8">
              <div class="pointer-events-none absolute -top-16 -right-12 size-56 rounded-full bg-primary-500/30 blur-3xl" aria-hidden="true" />
              <div class="relative">
                <span class="grid size-12 place-items-center rounded-2xl bg-white/10 text-primary-200 ring-1 ring-white/15">
                  <UIcon name="i-lucide-message-circle" class="size-6" />
                </span>
                <h2 class="mt-5 text-xl font-extrabold tracking-tight">
                  Pertanyaan tentang privasi?
                </h2>
                <p class="mt-2.5 max-w-xl text-sm/6.5 text-primary-100/75">
                  Hubungi {{ site.name }} di {{ site.phone.display }} atau kunjungi toko di {{ site.address.full }} pada {{ site.hours.summary }}.
                </p>
                <div class="mt-5 flex flex-wrap gap-3">
                  <UButton
                    color="success"
                    icon="i-simple-icons-whatsapp"
                    label="Hubungi via WhatsApp"
                    :to="generalWhatsAppUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="rounded-xl font-bold"
                  />
                  <UButton
                    color="neutral"
                    variant="outline"
                    icon="i-lucide-arrow-right"
                    label="Kembali ke Beranda"
                    to="/"
                    class="rounded-xl border-white/20 bg-white/5 font-semibold text-white hover:bg-white/10"
                  />
                </div>
              </div>
            </article>
          </div>
        </div>
      </UContainer>
    </section>
  </div>
</template>
