<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { computed, ref } from 'vue'
import { cn } from '~/lib/utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
  slotClass?: HTMLAttributes['class']
  gradientSize: number
  gradientColor: string
}>()

const mouseX = ref(-props.gradientSize * 10)
const mouseY = ref(-props.gradientSize * 10)

function handleMouseMove(event: MouseEvent) {
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
  mouseX.value = event.clientX - rect.left
  mouseY.value = event.clientY - rect.top
}

function handleMouseLeave() {
  mouseX.value = -props.gradientSize * 10
  mouseY.value = -props.gradientSize * 10
}

const backgroundStyle = computed(() => `radial-gradient(
  circle at ${mouseX.value}px ${mouseY.value}px,
  ${props.gradientColor} 0%,
  rgba(0, 0, 0, 0) 70%
)`)
</script>

<template>
  <div
    :class="cn('relative flex size-full overflow-hidden', props.class)"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
  >
    <div :class="cn('relative z-10', props.slotClass)">
      <slot />
    </div>
    <div
      class="pointer-events-none absolute inset-0"
      :style="{ background: backgroundStyle }"
    />
  </div>
</template>
