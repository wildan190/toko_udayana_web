<script setup lang="ts">
const props = withDefaults(defineProps<{
  rating?: number
  size?: 'sm' | 'md' | 'lg'
}>(), {
  rating: 5,
  size: 'sm'
})

const stars = [1, 2, 3, 4, 5]

const iconSize = computed(() => {
  return {
    sm: 'size-4',
    md: 'size-5',
    lg: 'size-6'
  }[props.size]
})
</script>

<template>
  <span
    class="inline-flex items-center gap-0.5 text-warning"
    role="img"
    :aria-label="`Rating ${rating} dari 5 bintang`"
  >
    <UIcon
      v-for="star in stars"
      :key="star"
      name="i-lucide-star"
      :class="[iconSize, star <= Math.round(rating) ? 'fill-current' : 'opacity-30']"
    />
  </span>
</template>
