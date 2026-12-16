<script lang="ts" setup generic="T">
import { usePreferredReducedMotion } from '@vueuse/core'
import { Motion } from 'motion-v'
import { computed, onBeforeUnmount, onMounted, shallowRef } from 'vue'

const props = withDefaults(defineProps<{
  items: readonly T[]
  delay?: number
}>(), {
  delay: 1000
})

defineSlots<{ default(props: { item: T }): unknown }>()

const motion = usePreferredReducedMotion()
const isReduced = computed(() => motion.value === 'reduce')
const shown = shallowRef<{ item: T, key: number }[]>([])
let shownCount = 0
let timer: ReturnType<typeof setInterval> | undefined

function showNext() {
  const item = props.items[shownCount % props.items.length]!
  const kept = shown.value.length < props.items.length ? shown.value : shown.value.slice(1)
  shown.value = [...kept, { item, key: shownCount }]
  shownCount += 1
}

onMounted(() => {
  if (isReduced.value) {
    shown.value = props.items.map((item, key) => ({ item, key })).reverse()
    return
  }
  showNext()
  timer = setInterval(showNext, props.delay)
})

onBeforeUnmount(() => {
  clearInterval(timer)
})
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <TransitionGroup
      name="list"
      tag="div"
      class="flex flex-col-reverse items-center gap-3"
      move-class="move"
    >
      <Motion
        v-for="entry in shown"
        :key="entry.key"
        as="div"
        :initial="isReduced ? false : { scale: 0, opacity: 0 }"
        :animate="{
          scale: 1,
          opacity: 1,
          y: 0
        }"
        :exit="{
          scale: 0,
          opacity: 0,
          y: 0
        }"
        :transition="{
          type: 'spring',
          stiffness: 350,
          damping: 40
        }"
        class="mx-auto w-full"
      >
        <slot :item="entry.item" />
      </Motion>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.move {
  transition: transform 0.4s ease-out;
}
</style>
