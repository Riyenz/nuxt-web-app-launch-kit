<script lang="ts" setup>
import { cn } from '~/lib/utils'

defineProps<{ class?: string }>()
</script>

<template>
  <div
    data-marquee
    :class="cn(`
      flex flex-row gap-(--gap) overflow-hidden p-2 [--duration:40s]
      [--gap:1rem]
    `, $props.class)"
  >
    <div
      v-for="index in 4"
      :key="index"
      data-marquee-track
      class="flex shrink-0 flex-row justify-around gap-(--gap)"
    >
      <slot />
    </div>
  </div>
</template>

<style scoped>
[data-marquee-track] {
  animation: marquee var(--duration) linear infinite;
}

[data-marquee]:hover [data-marquee-track] {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  [data-marquee-track] {
    animation: none;
  }
}

@keyframes marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(calc(-100% - var(--gap)));
  }
}
</style>
