<template>
  <div
    class="relative"
    :style="{ width: `${width}px`, height: `${width * 882 / 433}px` }"
  >
    <svg
      class="absolute inset-0 size-full"
      viewBox="0 0 433 882"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 73C2 32.6832 34.6832 0 75 0H357C397.317 0 430 32.6832 430 73V809C430 849.317 397.317 882 357 882H75C34.6832 882 2 849.317 2 809V73Z"
        class="fill-(--ui-border-accented)"
      />
      <path
        d="M0 171C0 170.448 0.447715 170 1 170H3V204H1C0.447715 204 0 203.552 0 203V171Z"
        class="fill-(--ui-border-accented)"
      />
      <path
        d="M1 234C1 233.448 1.44772 233 2 233H3.5V300H2C1.44772 300 1 299.552 1 299V234Z"
        class="fill-(--ui-border-accented)"
      />
      <path
        d="M1 319C1 318.448 1.44772 318 2 318H3.5V385H2C1.44772 385 1 384.552 1 384V319Z"
        class="fill-(--ui-border-accented)"
      />
      <path
        d="M430 279H432C432.552 279 433 279.448 433 280V384C433 384.552 432.552 385 432 385H430V279Z"
        class="fill-(--ui-border-accented)"
      />
      <path
        d="M6 74C6 35.3401 37.3401 4 76 4H356C394.66 4 426 35.3401 426 74V808C426 846.66 394.66 878 356 878H76C37.3401 878 6 846.66 6 808V74Z"
        class="fill-(--ui-bg)"
      />
      <path
        d="M174 5H258V5.5C258 6.60457 257.105 7.5 256 7.5H176C174.895 7.5 174 6.60457 174 5.5V5Z"
        class="fill-(--ui-border-accented)"
      />
      <path
        d="M21.25 75C21.25 44.2101 46.2101 19.25 77 19.25H355C385.79 19.25 410.75 44.2101 410.75 75V807C410.75 837.79 385.79 862.75 355 862.75H77C46.2101 862.75 21.25 837.79 21.25 807V75Z"
        class="fill-(--ui-border) stroke-(--ui-border) stroke-[0.5]"
      />
    </svg>
    <div
      class="absolute overflow-hidden bg-default"
      :style="{ left: `${21.25 * scale}px`, top: `${19.25 * scale}px`, width: `${389.5 * scale}px`, height: `${843.5 * scale}px`, borderRadius: `${55.75 * scale}px` }"
    >
      <div
        class="relative origin-top-left"
        :style="{ width: '389.5px', height: '843.5px', transform: `scale(${scale})` }"
      >
        <slot />
        <div
          class="
            absolute top-[10.75px] left-[132.75px] z-30 h-[37px] w-[124px]
            rounded-full bg-inverted
          "
        >
          <span
            class="
              absolute top-[13px] left-[100px] size-[11px] rounded-full
              bg-(--ui-border-accented)
            "
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{ width?: number }>(), { width: 248 })

const scale = computed(() => props.width / 433)
</script>
