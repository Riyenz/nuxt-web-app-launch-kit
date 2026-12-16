<script setup lang="ts">
import { cn } from '~/lib/utils'

const props = withDefaults(defineProps<{
  value: number
  gaugePrimaryColor?: string
  gaugeSecondaryColor?: string
  class?: string
  circleStrokeWidth?: number
}>(), {
  gaugePrimaryColor: 'rgb(79 70 229)',
  gaugeSecondaryColor: 'rgba(0, 0, 0, 0.1)',
  circleStrokeWidth: 10
})

const circumference = 2 * Math.PI * 45
const percentPx = circumference / 100

const percentageInPx = `${percentPx}px`
</script>

<template>
  <div
    data-progress-circle
    :class="cn(`relative size-40 text-2xl font-semibold`, props.class)"
  >
    <svg
      fill="none"
      class="size-full"
      stroke-width="2"
      viewBox="0 0 100 100"
    >
      <circle
        v-if="value <= 90 && value >= 0"
        cx="50"
        cy="50"
        r="45"
        :stroke-width="circleStrokeWidth"
        stroke-dashoffset="0"
        stroke-linecap="round"
        stroke-linejoin="round"
        data-gauge="secondary"
        class="opacity-100"
      />
      <circle
        cx="50"
        cy="50"
        r="45"
        :stroke-width="circleStrokeWidth"
        stroke-dashoffset="0"
        stroke-linecap="round"
        stroke-linejoin="round"
        data-gauge="primary"
        class="opacity-100"
      />
    </svg>
    <span
      :data-current-value="value"
      class="absolute inset-0 m-auto size-fit"
    >
      {{ value }}
    </span>
  </div>
</template>

<style scoped>
[data-progress-circle] {
  --circle-size: 100px;
  --circumference: v-bind(circumference);
  --percent-to-px: v-bind(percentageInPx);
  --gap-percent: 5;
  --offset-factor: 0;
  --transition-step: 200ms;
  --percent-to-deg: 3.6deg;
  transform: translateZ(0);
}

[data-gauge="primary"] {
  stroke: v-bind(gaugePrimaryColor);
  --stroke-percent: v-bind(value);
  stroke-dasharray: calc(var(--stroke-percent) * var(--percent-to-px)) var(--circumference);
  transition:
    1s ease,
    stroke 1s ease;
  transition-property: stroke-dasharray, transform;
  transform: rotate(
    calc(-90deg + var(--gap-percent) * var(--offset-factor) * var(--percent-to-deg))
  );
  transform-origin: calc(var(--circle-size) / 2) calc(var(--circle-size) / 2);
}

[data-gauge="secondary"] {
  stroke: v-bind(gaugeSecondaryColor);
  --stroke-percent: 90 - v-bind(value);
  --offset-factor-secondary: calc(1 - var(--offset-factor));
  stroke-dasharray: calc(var(--stroke-percent) * var(--percent-to-px)) var(--circumference);
  transform: rotate(
      calc(
        1turn - 90deg -
          (var(--gap-percent) * var(--percent-to-deg) * var(--offset-factor-secondary))
      )
    )
    scaleY(-1);
  transition: all 1s ease;
  transform-origin: calc(var(--circle-size) / 2) calc(var(--circle-size) / 2);
}
</style>
