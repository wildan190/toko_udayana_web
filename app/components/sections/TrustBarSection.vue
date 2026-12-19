<script setup lang="ts">
const { stats } = useHomeViewModel()
</script>

<template>
  <section class="relative z-10 -mt-16 sm:-mt-20" aria-label="Ringkasan Toko Sembako Udayana">
    <UContainer>
      <div class="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-secondary-100 bg-secondary-100 shadow-xl shadow-secondary-950/10 lg:grid-cols-4">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="flex items-center gap-3.5 bg-white p-4 sm:gap-4 sm:p-6"
        >
          <span
            class="grid size-11 shrink-0 place-items-center rounded-2xl sm:size-13"
            :class="stat.highlightIcon ? 'bg-warning-50 text-warning-500' : 'bg-primary-50 text-primary-700'"
          >
            <UIcon
              :name="stat.icon"
              class="size-5.5 sm:size-6"
              :class="stat.highlightIcon ? 'fill-current' : ''"
            />
          </span>
          <div class="min-w-0">
            <p class="text-2xl leading-none font-extrabold tracking-tight text-secondary-950 sm:text-3xl">
              {{ stat.value }}
            </p>
            <p class="mt-1.5 text-xs/4.5 font-medium text-neutral-500 sm:text-[13px]/5">
              {{ stat.label }}
            </p>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
