<script lang="ts" setup>
import { usePreferredReducedMotion } from '@vueuse/core'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const props = withDefaults(defineProps<{
  containerRef: HTMLElement
  fromRef: HTMLElement
  toRef: HTMLElement
  curvature?: number
  pathColor?: string
  pathWidth?: number
  pathOpacity?: number
  gradientStartColor?: string
  gradientStopColor?: string
  duration?: number
  beamLength?: number
}>(), {
  curvature: 0,
  duration: 5,
  pathColor: 'gray',
  pathWidth: 2,
  pathOpacity: 0.2,
  gradientStartColor: '#FFAA40',
  gradientStopColor: '#9C40FF',
  beamLength: 10
})

const id = `beam-${Math.random().toString(36).substring(2, 10)}`
const motion = usePreferredReducedMotion()
const isVertical = ref(false)
const isBackward = ref(false)
const pathD = ref('')
const svgDimensions = ref({ width: 0, height: 0 })

const axis = computed(() => (isVertical.value ? 'y' : 'x'))
const startValues = computed(() => isBackward.value
  ? `${100 - props.beamLength}%; ${-props.beamLength}%;`
  : `${props.beamLength}%; ${100 + props.beamLength}%;`)
const endValues = computed(() => (isBackward.value ? '100%; 0%;' : '0%; 100%;'))

let resizeObserver: ResizeObserver | undefined

onMounted(() => {
  resizeObserver = new ResizeObserver(updatePath)
  resizeObserver.observe(props.containerRef)
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
})

function updatePath() {
  const containerRect = props.containerRef.getBoundingClientRect()
  const rectA = props.fromRef.getBoundingClientRect()
  const rectB = props.toRef.getBoundingClientRect()

  svgDimensions.value = { width: containerRect.width, height: containerRect.height }

  const startX = rectA.left - containerRect.left + rectA.width / 2
  const startY = rectA.top - containerRect.top + rectA.height / 2
  const endX = rectB.left - containerRect.left + rectB.width / 2
  const endY = rectB.top - containerRect.top + rectB.height / 2

  isVertical.value = Math.abs(endY - startY) > Math.abs(endX - startX)
  isBackward.value = isVertical.value ? endY < startY : endX < startX

  const controlY = startY - props.curvature
  pathD.value = `M ${startX},${startY} Q ${(startX + endX) / 2},${controlY} ${endX},${endY}`
}
</script>

<template>
  <svg
    fill="none"
    :width="svgDimensions.width"
    :height="svgDimensions.height"
    xmlns="http://www.w3.org/2000/svg"
    :viewBox="`0 0 ${svgDimensions.width} ${svgDimensions.height}`"
    class="pointer-events-none absolute top-0 left-0 transform-gpu stroke-2"
  >
    <path
      :d="pathD"
      :style="{ stroke: pathColor }"
      :stroke-width="pathWidth"
      :stroke-opacity="pathOpacity"
      stroke-linecap="round"
    />
    <path
      :d="pathD"
      :stroke-width="pathWidth"
      :stroke="`url(#${id})`"
      stroke-opacity="1"
      stroke-linecap="round"
    />
    <defs>
      <linearGradient
        :id="id"
        gradientUnits="userSpaceOnUse"
        x1="0%"
        x2="0%"
        y1="0%"
        y2="0%"
      >
        <stop
          :style="{ stopColor: gradientStartColor }"
          stop-opacity="0"
        />
        <stop :style="{ stopColor: gradientStartColor }" />
        <stop
          offset="32.5%"
          :style="{ stopColor: gradientStopColor }"
        />
        <stop
          offset="100%"
          :style="{ stopColor: gradientStopColor }"
          stop-opacity="0"
        />
        <template v-if="motion !== 'reduce'">
          <animate
            :key="`${axis}1`"
            :attributeName="`${axis}1`"
            :values="startValues"
            :dur="`${duration}s`"
            keyTimes="0; 1"
            calcMode="linear"
            repeatCount="indefinite"
          />
          <animate
            :key="`${axis}2`"
            :attributeName="`${axis}2`"
            :values="endValues"
            :dur="`${duration}s`"
            keyTimes="0; 1"
            calcMode="linear"
            repeatCount="indefinite"
          />
        </template>
      </linearGradient>
    </defs>
  </svg>
</template>
