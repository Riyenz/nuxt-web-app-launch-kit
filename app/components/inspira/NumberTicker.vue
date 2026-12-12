<script setup lang="ts">
import { TransitionPresets, usePreferredReducedMotion, useTransition } from '@vueuse/core'
import { computed } from 'vue'
import { cn } from '~/lib/utils'

const props = withDefaults(defineProps<{
  value: number
  duration?: number
  decimalPlaces?: number
  class?: string
}>(), {
  duration: 1000,
  decimalPlaces: 2
})

const motion = usePreferredReducedMotion()

const shownValue = useTransition(() => props.value, {
  duration: props.duration,
  easing: TransitionPresets.easeOutCubic,
  disabled: computed(() => motion.value === 'reduce')
})

const output = computed(() => new Intl.NumberFormat('en-US', {
  minimumFractionDigits: props.decimalPlaces,
  maximumFractionDigits: props.decimalPlaces
}).format(Number(shownValue.value.toFixed(props.decimalPlaces))))
</script>

<template>
  <span :class="cn('inline-block tracking-wider tabular-nums', props.class)">
    {{ output }}
  </span>
</template>
