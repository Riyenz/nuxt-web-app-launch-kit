<script setup lang="ts">
import { cn } from '~/lib/utils'

interface Props {
  size?: number
  class?: string
  opacity?: number
  animationDelay?: number
  borderStyle?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 210,
  opacity: 0.24
})
</script>

<template>
  <div
    data-ripple-circle
    :class="cn(`absolute rounded-full`, props.class)"
  />
</template>

<style scoped>
[data-ripple-circle] {
  animation: ripple-effect 2s ease-in-out infinite;
  border-width: 1px;
  top: 50%;
  left: 50%;
  width: v-bind("`${props.size}px`");
  height: v-bind("`${props.size}px`");
  animation-delay: v-bind("`${props.animationDelay}ms`");
  opacity: v-bind("props.opacity");
  transform: translate(-50%, -50%) scale(1);
  border-style: v-bind("props.borderStyle");
}

@media (prefers-reduced-motion: reduce) {
  [data-ripple-circle] {
    animation: none;
  }
}

@keyframes ripple-effect {
  0%,
  100% {
    transform: translate(-50%, -50%) scale(1);
  }

  50% {
    transform: translate(-50%, -50%) scale(0.9);
  }
}
</style>
