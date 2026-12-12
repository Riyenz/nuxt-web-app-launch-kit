<script lang="ts" setup>
defineProps<{ to: string }>()
</script>

<template>
  <NuxtLink
    :to="to"
    data-shimmer-button
    class="
      group relative z-0 flex h-12 w-full transform-gpu cursor-pointer
      items-center justify-center overflow-hidden rounded-(--radius) border
      border-white/10 px-7 py-3 text-base font-medium whitespace-nowrap
      text-white transition-transform duration-300 ease-in-out
      [background:var(--bg)]
      active:translate-y-px
      sm:w-auto sm:min-w-44
    "
  >
    <div
      class="@container-size absolute inset-0 -z-30 overflow-visible blur-[1px]"
    >
      <div
        data-shimmer-slide
        class="absolute inset-0 aspect-[1] h-[100cqh] rounded-none [mask:none]"
      >
        <div
          data-shimmer-spin
          class="
            absolute -inset-full w-auto [translate:0_0] rotate-0
            [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]
          "
        />
      </div>
    </div>
    <span
      class="
        pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12
        animate-sheen bg-white/30
        motion-reduce:animate-none
      "
    />
    <slot />

    <div
      class="
        absolute inset-0 size-full transform-gpu rounded-2xl px-4 py-1.5 text-sm
        font-medium shadow-[inset_0_-8px_10px_#ffffff1f] transition-all
        duration-300 ease-in-out
        group-hover:shadow-[inset_0_-6px_10px_#ffffff3f]
        group-active:shadow-[inset_0_-10px_10px_#ffffff3f]
      "
    />

    <div
      class="
        absolute inset-(--cut) -z-20 rounded-(--radius) [background:var(--bg)]
      "
    />
  </NuxtLink>
</template>

<style scoped>
[data-shimmer-button] {
  --spread: 90deg;
  --shimmer-color: #ffffff;
  --radius: 100px;
  --speed: 2.4s;
  --cut: 2px;
  --bg: var(--ui-color-primary-600);
}

@keyframes shimmer-btn-shimmer-slide {
  to {
    transform: translate(calc(100cqw - 100%), 0);
  }
}

@keyframes shimmer-btn-spin-around {
  0% {
    transform: translateZ(0) rotate(0);
  }
  15%,
  35% {
    transform: translateZ(0) rotate(90deg);
  }
  65%,
  85% {
    transform: translateZ(0) rotate(270deg);
  }
  100% {
    transform: translateZ(0) rotate(360deg);
  }
}

[data-shimmer-slide] {
  animation: shimmer-btn-shimmer-slide var(--speed) ease-in-out infinite alternate;
}

[data-shimmer-spin] {
  animation: shimmer-btn-spin-around calc(var(--speed) * 2) infinite linear;
}

@media (prefers-reduced-motion: reduce) {
  [data-shimmer-slide],
  [data-shimmer-spin] {
    animation: none;
  }
}
</style>
