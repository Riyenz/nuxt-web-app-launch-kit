<template>
  <div>
    <UHeader v-if="!isLanding">
      <template #left>
        <NuxtLink
          to="/"
          class="flex items-center gap-2"
        >
          <img
            src="/logo.svg"
            alt=""
            class="size-7"
          >
          <span class="text-lg font-semibold tracking-tight text-highlighted">{{ product.name }}</span>
        </NuxtLink>
      </template>

      <nav
        class="
          absolute left-1/2 hidden -translate-x-1/2 items-center gap-8
          md:flex
        "
      >
        <NuxtLink
          v-for="item in siteNav"
          :key="item.label"
          :to="item.to"
          class="
            text-sm text-muted transition-colors
            hover:text-default
          "
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <template #right>
        <UColorModeButton />

        <template v-if="isLoaded">
          <UButton
            v-if="isSignedIn"
            to="/app/dashboard"
            icon="hugeicons:dashboard-browsing"
            label="Dashboard"
          />
          <UButton
            v-else
            to="/auth/sign-in"
            icon="hugeicons:login-02"
            label="Login"
          />
        </template>
      </template>
    </UHeader>

    <UMain>
      <slot />
    </UMain>

    <USeparator
      v-if="!isLanding"
      icon="hugeicons:robotic"
    />

    <UFooter
      v-if="!isLanding"
      id="contact"
    >
      <template #left>
        <p class="text-sm text-muted">
          {{ product.name }} • © {{ new Date().getFullYear() }}
        </p>
      </template>

      <template #right>
        <UButton
          to="https://github.com/Riyenz/nuxt-web-app-launch-kit"
          target="_blank"
          icon="hugeicons:github"
          aria-label="GitHub"
          color="neutral"
          variant="ghost"
        />
      </template>
    </UFooter>
  </div>
</template>

<script lang="ts" setup>
import { product, siteNav } from '~/lib/showcase/landing'

const { isLoaded, isSignedIn } = storeToRefs(useAuthStore())
const route = useRoute()
const isLanding = computed(() => route.path === '/')
</script>
