<template>
  <UDashboardGroup unit="rem">
    <UDashboardSidebar
      id="workspace"
      v-model:collapsed="isCollapsed"
      collapsible
      :default-size="16"
      :collapsed-size="5"
    >
      <template #header="{ collapsed }">
        <NuxtLink
          to="/app/dashboard"
          class="flex min-w-0 items-center gap-2"
          :class="collapsed ? 'mx-auto' : 'px-2'"
        >
          <span
            class="
              flex size-8 shrink-0 items-center justify-center rounded-full
              bg-primary text-inverted
            "
          >
            <UIcon
              name="hugeicons:shopping-bag-02"
              class="size-4.5"
            />
          </span>
          <span
            v-if="!collapsed"
            class="min-w-0 leading-tight"
          >
            <span class="block truncate text-sm font-semibold text-highlighted">{{ shop.name }}</span>
            <span class="block truncate text-xs text-muted">{{ shop.domain }}</span>
          </span>
        </NuxtLink>
      </template>

      <template #default="{ collapsed }">
        <UNavigationMenu
          :items="storeItems(collapsed)"
          :collapsed="collapsed"
          orientation="vertical"
          color="neutral"
          tooltip
        />
        <USeparator v-if="collapsed" />
        <UNavigationMenu
          :items="businessItems"
          :collapsed="collapsed"
          orientation="vertical"
          color="neutral"
          tooltip
        />
        <div class="mt-auto">
          <UNavigationMenu
            :items="footerItems"
            :collapsed="collapsed"
            orientation="vertical"
            color="neutral"
            tooltip
          />
        </div>
      </template>

      <template #footer="{ collapsed }">
        <div
          v-if="!collapsed"
          class="w-full rounded-lg border border-default p-3"
        >
          <div class="flex items-center justify-between gap-2 text-sm">
            <span class="font-medium whitespace-nowrap text-highlighted">{{ planUsage.name }}</span>
            <span class="whitespace-nowrap text-muted">{{ planUsageLabel }}</span>
          </div>
          <div class="mt-2">
            <UProgress
              :model-value="planUsagePercent"
              size="sm"
            />
          </div>
          <div class="mt-2">
            <UButton
              label="Upgrade plan"
              variant="link"
              size="sm"
            />
          </div>
        </div>
        <UTooltip
          v-else
          :text="`${planUsage.name}: ${planUsageLabel}. Upgrade plan`"
          :content="{ side: 'right' }"
        >
          <UButton
            icon="hugeicons:rocket-01"
            color="neutral"
            variant="outline"
            aria-label="Upgrade plan"
            block
          />
        </UTooltip>
      </template>
    </UDashboardSidebar>

    <UDashboardPanel id="workspace-main">
      <template #header>
        <UDashboardNavbar>
          <template #leading>
            <UDashboardSidebarCollapse />
          </template>
          <template #trailing>
            <div
              class="
                hidden w-96 max-w-full
                sm:ml-1.5 sm:block
              "
            >
              <UDashboardSearchButton
                label="Search orders, products, customers"
                variant="soft"
                block
              />
            </div>
          </template>
          <template #right>
            <UColorModeButton />
            <UChip
              :show="unreadCount > 0"
              :text="unreadCount"
              color="error"
              size="3xl"
            >
              <UButton
                icon="hugeicons:notification-03"
                color="neutral"
                variant="ghost"
                :aria-label="notificationsLabel"
                @click="isNotificationsOpen = true"
              />
            </UChip>
            <UDropdownMenu
              :items="profileItems"
              :content="{ align: 'end' }"
            >
              <UButton
                :aria-label="displayName"
                color="neutral"
                variant="ghost"
                square
              >
                <UAvatar
                  :alt="displayName"
                  :src="user?.image ?? undefined"
                />
              </UButton>
            </UDropdownMenu>
          </template>
        </UDashboardNavbar>
      </template>

      <template #body>
        <slot />
      </template>
    </UDashboardPanel>

    <UDashboardSearch :groups="searchGroups" />

    <USlideover
      v-model:open="isNotificationsOpen"
      title="Notifications"
    >
      <template #body>
        <div class="flex flex-col gap-5">
          <UUser
            v-for="item in notifications"
            :key="item.id"
            :name="item.title"
            :description="`${item.description} · ${item.time}`"
            :avatar="{ icon: item.icon }"
            :chip="item.isUnread"
          />
        </div>
      </template>
      <template #footer>
        <UButton
          v-if="unreadCount > 0"
          label="Mark all read"
          color="neutral"
          variant="outline"
          block
          @click="notificationsStore.markAllRead()"
        />
      </template>
    </USlideover>
  </UDashboardGroup>
</template>

<script lang="ts" setup>
import type { DropdownMenuItem, NavigationMenuItem } from '@nuxt/ui'
import { planUsage, shop } from '~/lib/showcase/dashboard'
import { count, percentOf } from '~/lib/showcase/format'

const route = useRoute()
const toast = useToast()
const authStore = useAuthStore()
const { user, isSignedIn } = storeToRefs(authStore)
const { isCollapsed } = storeToRefs(useSidebarStore())
const notificationsStore = useNotificationsStore()
const { items: notifications, unreadCount } = storeToRefs(notificationsStore)
const isNotificationsOpen = ref(false)
const notificationsLabel = computed(() => (unreadCount.value > 0 ? `Notifications, ${unreadCount.value} unread` : 'Notifications'))

const displayName = computed(() => user.value?.name || user.value?.email || 'Account')
const planUsagePercent = percentOf(planUsage.ordersUsed, planUsage.orderLimit)
const planUsageLabel = `${count(planUsage.ordersUsed)} / ${count(planUsage.orderLimit)} orders`

watch(isSignedIn, (isNowSignedIn) => {
  if (!isNowSignedIn) {
    void navigateTo({ path: '/auth/sign-in', query: { redirect: route.fullPath } })
  }
})

async function signOut() {
  const error = await authStore.signOut()

  if (error) {
    toast.add({ title: 'Could not sign out', description: error, color: 'error' })
  }
}

function storeItems(isRail: boolean): NavigationMenuItem[] {
  return [
    { label: 'Store', type: 'label' },
    { label: 'Dashboard', icon: 'hugeicons:dashboard-square-01', to: '/app/dashboard' },
    {
      label: 'Orders',
      icon: 'hugeicons:package',
      badge: isRail ? undefined : shop.newOrders,
      chip: isRail ? { color: 'primary' } : undefined,
      tooltip: { text: `Orders · ${shop.newOrders} new` }
    },
    { label: 'Products', icon: 'hugeicons:tag-01' },
    { label: 'Customers', icon: 'hugeicons:user-group' },
    { label: 'Content', icon: 'hugeicons:image-01' },
    { label: 'Online Store', icon: 'hugeicons:store-01' }
  ]
}

const businessItems: NavigationMenuItem[] = [
  { label: 'Business', type: 'label' },
  { label: 'Finances', icon: 'hugeicons:wallet-01' },
  { label: 'Analytics', icon: 'hugeicons:chart-01' },
  { label: 'Discounts', icon: 'hugeicons:discount-01' }
]

const footerItems: NavigationMenuItem[] = [
  { label: 'Settings', icon: 'hugeicons:settings-02' },
  { label: 'Help & Support', icon: 'hugeicons:help-circle' }
]

const profileItems = computed<DropdownMenuItem[][]>(() => [
  [
    { label: displayName.value, type: 'label' }
  ],
  [
    { label: 'Profile', icon: 'hugeicons:user' },
    { label: 'Billing', icon: 'hugeicons:credit-card' }
  ],
  [
    { label: 'Sign out', icon: 'hugeicons:logout-03', color: 'error', onSelect: signOut }
  ]
])

const searchGroups = [
  {
    id: 'pages',
    label: 'Pages',
    items: [
      { label: 'Dashboard', icon: 'hugeicons:dashboard-square-01', to: '/app/dashboard' }
    ]
  }
]
</script>
