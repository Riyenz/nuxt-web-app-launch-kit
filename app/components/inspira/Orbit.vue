<script lang="ts" setup>
import { cn } from '~/lib/utils'
import { computed } from 'vue'

interface Props {
  class?: string
  direction?: 'normal' | 'reverse'
  duration?: number
  delay?: number
  radius?: number
  path?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  direction: 'normal',
  duration: 20,
  delay: 10,
  radius: 50,
  path: false
})

const negativeDelay = computed(() => -props.delay)
</script>

<template>
  <svg
    v-if="path"
    class="pointer-events-none absolute inset-0 size-full"
  >
    <circle
      class="stroke-(--ui-border-accented) stroke-1"
      cx="50%"
      cy="50%"
      :r="radius"
      fill="none"
    />
  </svg>
  <div
    data-orbit
    :class="cn(`absolute flex size-full transform-gpu`, props.class)"
  >
    <slot />
  </div>
</template>

<style scoped>
@keyframes orbit {
  0% {
    transform: rotate(0deg) translateY(calc(v-bind(radius) * 1px)) rotate(0deg);
  }
  100% {
    transform: rotate(360deg) translateY(calc(v-bind(radius) * 1px)) rotate(-360deg);
  }
}

[data-orbit] {
  animation: orbit calc(v-bind(duration) * 1s) linear infinite;
  animation-delay: calc(v-bind(negativeDelay) * 1s);
  animation-direction: v-bind(direction);
}
</style>
