<script lang="ts" setup>
import { cn } from '~/lib/utils'
import { Motion } from 'motion-v'
import type { VNode } from 'vue'
import { computed, onBeforeUnmount, onMounted, ref, useSlots } from 'vue'

interface Props {
  class?: string
  delay?: number
}

const props = withDefaults(defineProps<Props>(), {
  delay: 1000
})

const slots = useSlots()
const displayedItems = ref<{ node: VNode, id: string }[]>([])
const nextIndex = ref(0)
let isLooping = true

onMounted(startLoop)
onBeforeUnmount(() => {
  isLooping = false
})

async function startLoop() {
  const [fragment] = slots.default?.() ?? []
  const notifications = Array.isArray(fragment?.children) ? fragment.children as VNode[] : []
  if (!notifications.length) return

  while (isLooping && displayedItems.value.length < notifications.length) {
    displayedItems.value.push({
      node: notifications[nextIndex.value]!,
      id: `${nextIndex.value}-${Date.now()}`
    })
    nextIndex.value = (nextIndex.value + 1) % notifications.length
    await wait(props.delay)
  }

  while (isLooping) {
    displayedItems.value.shift()
    displayedItems.value.push({
      node: notifications[nextIndex.value]!,
      id: `${nextIndex.value}-${Date.now()}`
    })
    nextIndex.value = (nextIndex.value + 1) % notifications.length
    await wait(props.delay)
  }
}

const itemsToShow = computed(() => displayedItems.value)

async function wait(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}
</script>

<template>
  <div :class="cn(`flex flex-col items-center gap-4`, props.class)">
    <transition-group
      name="list"
      tag="div"
      class="flex flex-col-reverse items-center gap-3"
      move-class="move"
    >
      <Motion
        v-for="data in itemsToShow"
        :key="data.id"
        as="div"
        :initial="{ scale: 0, opacity: 0 }"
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
        <component :is="data.node" />
      </Motion>
    </transition-group>
  </div>
</template>

<style scoped>
.move {
  transition: transform 0.4s ease-out;
}
</style>
