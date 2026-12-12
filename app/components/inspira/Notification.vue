<script lang="ts" setup>
interface NotificationProps {
  name?: string
  description?: string
  time?: string
  icon?: string
  color?: string
}

withDefaults(defineProps<NotificationProps>(), {
  name: '',
  description: '',
  time: '',
  icon: '',
  color: ''
})
</script>

<template>
  <div
    class="
      relative mx-auto min-h-fit w-full transform-gpu cursor-pointer
      overflow-hidden rounded-sm bg-default p-4
      [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]
      transition-all duration-200 ease-in-out
      dark:bg-transparent dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]
      dark:[border:1px_solid_rgba(255,255,255,.1)]
    "
  >
    <div class="flex flex-row items-center gap-3">
      <div
        class="flex size-10 shrink-0 items-center justify-center rounded-sm"
        :style="`background-color: ${color}`"
      >
        <UIcon
          :name="icon"
          class="size-5 text-white"
        />
      </div>
      <div class="flex flex-col overflow-hidden">
        <div
          class="
            flex flex-row items-center font-medium whitespace-pre
            text-highlighted
          "
        >
          <span class="text-sm">{{ name }}</span>
          <span class="mx-1">·</span>
          <span class="text-xs text-muted">{{ time }}</span>
        </div>
        <p class="text-sm font-normal text-muted">
          {{ description }}
        </p>
      </div>
    </div>
  </div>
</template>
