<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  size?: number
  duration?: number
  borderWidth?: number
  colorFrom?: string
  colorTo?: string
}>(), {
  size: 200,
  duration: 15,
  borderWidth: 1.5,
  colorFrom: '#ffaa40',
  colorTo: '#9c40ff'
})

const durationInSeconds = computed(() => `${props.duration}s`)
</script>

<template>
  <div
    data-border-beam
    class="
      pointer-events-none absolute inset-0 rounded-[inherit] mask-intersect!
      [mask-clip:padding-box,border-box]!
      [border:calc(var(--border-width)*1px)_solid_transparent]
      [mask:linear-gradient(transparent,transparent),linear-gradient(white,white)]
      after:absolute after:aspect-square after:w-[calc(var(--size)*1px)]
      after:[background:linear-gradient(to_left,var(--color-from),var(--color-to),transparent)]
      after:[offset-anchor:90%_50%]
      after:[offset-path:rect(0_auto_auto_0_round_calc(var(--size)*1px))]
    "
  />
</template>

<style scoped>
[data-border-beam] {
  --size: v-bind(size);
  --duration: v-bind(durationInSeconds);
  --border-width: v-bind(borderWidth);
  --color-from: v-bind(colorFrom);
  --color-to: v-bind(colorTo);
}

[data-border-beam]::after {
  animation: border-beam-anim var(--duration) infinite linear;
}

@media (prefers-reduced-motion: reduce) {
  [data-border-beam]::after {
    animation: none;
  }
}

@keyframes border-beam-anim {
  to {
    offset-distance: 100%;
  }
}
</style>
