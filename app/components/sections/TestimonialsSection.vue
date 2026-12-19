<script setup lang="ts">
const { site, ratingLabel } = useSiteViewModel()
const { testimonials } = useHomeViewModel()
</script>

<template>
  <section id="ulasan" class="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
    <UContainer>
      <SectionHeading
        eyebrow="Kata Pembeli"
        eyebrow-icon="i-lucide-quote"
        title="Dipercaya warga Denpasar untuk belanja harian"
        description="Beberapa ulasan pembeli yang dibagikan melalui listing Google Maps Toko Sembako Udayana."
      />

      <div class="mt-12 grid items-stretch gap-5 lg:grid-cols-[0.85fr_2fr]">
        <!-- Ringkasan rating Google -->
        <div class="relative flex flex-col overflow-hidden rounded-3xl bg-linear-to-br from-secondary-950 via-secondary-900 to-secondary-950 p-7 text-white shadow-xl shadow-secondary-950/15">
          <div class="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-primary-500/30 blur-3xl" aria-hidden="true" />

          <div class="relative flex items-center gap-3">
            <span class="grid size-11 place-items-center rounded-2xl bg-white shadow-md">
              <GoogleGlyph class="size-6" />
            </span>
            <div>
              <p class="text-sm font-bold">
                Ulasan Google Maps
              </p>
              <p class="text-xs text-primary-100/65">
                Listing SEMBAKO UDAYANA
              </p>
            </div>
          </div>

          <div class="relative mt-7 flex items-end gap-3">
            <span class="text-6xl leading-none font-extrabold tracking-tight">{{ ratingLabel }}</span>
            <span class="pb-1.5 text-sm font-medium text-primary-100/70">/ 5,0</span>
          </div>
          <div class="relative mt-3">
            <StarRating :rating="site.rating.value" size="lg" />
          </div>
          <p class="relative mt-3 text-sm text-primary-100/75">
            Berdasarkan {{ site.rating.count }} ulasan pembeli di Google Maps.
          </p>

          <p class="relative mt-5 flex-1 text-sm/6.5 text-primary-100/70">
            Ulasan asli dapat dilihat langsung pada listing Google Maps toko. Kami tidak menambahkan nama atau ulasan yang tidak berasal dari pembeli.
          </p>

          <UButton
            color="neutral"
            variant="outline"
            icon="i-lucide-map-pin"
            trailing-icon="i-lucide-arrow-up-right"
            label="Lihat di Google Maps"
            :to="site.maps.url"
            target="_blank"
            rel="noopener noreferrer"
            class="relative mt-6 justify-center rounded-xl border-white/20 bg-white/5 font-semibold text-white hover:bg-white/10"
          />
        </div>

        <!-- Kartu ulasan -->
        <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <figure
            v-for="(testimonial, index) in testimonials"
            :key="index"
            class="flex h-full flex-col rounded-3xl border border-secondary-100 bg-primary-50/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:bg-white hover:shadow-xl hover:shadow-secondary-900/8 sm:p-7"
            :class="index === 2 ? 'sm:col-span-2 xl:col-span-1' : ''"
          >
            <div class="flex items-center justify-between">
              <UIcon name="i-lucide-quote" class="size-8 text-primary-300" />
              <StarRating :rating="testimonial.rating" size="sm" />
            </div>

            <blockquote class="mt-4 flex-1 text-[15px]/7 text-secondary-800">
              “{{ testimonial.quote }}”
            </blockquote>

            <figcaption class="mt-6 flex items-center gap-3 border-t border-secondary-100 pt-5">
              <span class="grid size-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-primary-500 to-secondary-900 text-sm font-bold text-white">
                {{ testimonial.author.charAt(0) }}
              </span>
              <span>
                <span class="block text-sm font-bold text-secondary-950">{{ testimonial.author }}</span>
                <span class="mt-0.5 block text-xs text-neutral-500">{{ testimonial.detail }}</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </UContainer>
  </section>
</template>
