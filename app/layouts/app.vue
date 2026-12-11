<template>
  <UDashboardGroup>
    <UDashboardSidebar
      v-model:collapsed="isCollapsed"
      collapsible
    >
      <template #header="{ collapsed }">
        <UButton
          to="/app/dashboard"
          icon="hugeicons:shopping-bag-02"
          :label="collapsed ? undefined : 'Nuxt Boilerplate'"
          :square="collapsed"
          color="neutral"
          variant="ghost"
          size="lg"
        />
      </template>

      <template #default="{ collapsed }">
        <UDashboardSearchButton :collapsed="collapsed" />
        <UNavigationMenu
          :items="mainItems"
          :collapsed="collapsed"
          orientation="vertical"
          tooltip
          popover
        />
        <USeparator />
        <UNavigationMenu
          :items="moreItems"
          :collapsed="collapsed"
          orientation="vertical"
          tooltip
          popover
        />
        <div class="mt-auto flex flex-col gap-2">
          <UNavigationMenu
            :items="footerItems"
            :collapsed="collapsed"
            orientation="vertical"
            tooltip
          />
          <UButton
            icon="hugeicons:crown"
            :label="collapsed ? undefined : 'Upgrade'"
            :square="collapsed"
            variant="soft"
            block
          />
        </div>
      </template>

      <template #footer="{ collapsed }">
        <UDropdownMenu
          :items="profileItems"
          :content="{ side: 'top', align: 'start' }"
        >
          <UButton
            :avatar="{ src: user?.image ?? undefined, alt: displayName }"
            :label="collapsed ? undefined : displayName"
            :trailing-icon="collapsed ? undefined : 'hugeicons:unfold-more'"
            :square="collapsed"
            color="neutral"
            variant="ghost"
            block
          />
        </UDropdownMenu>
      </template>
    </UDashboardSidebar>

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

    <slot />
  </UDashboardGroup>
</template>

<script lang="ts" setup>
import type { DropdownMenuItem, NavigationMenuItem } from '@nuxt/ui'

const route = useRoute()
const toast = useToast()
const authStore = useAuthStore()
const { user, isSignedIn } = storeToRefs(authStore)
const colorMode = useColorMode()
const { isCollapsed } = storeToRefs(useSidebarStore())
const notificationsStore = useNotificationsStore()
const { items: notifications, unreadCount } = storeToRefs(notificationsStore)
const isNotificationsOpen = ref(false)

const isDark = computed(() => colorMode.value === 'dark')
const displayName = computed(() => user.value?.name || user.value?.email || 'Account')

watch(isSignedIn, (isNowSignedIn) => {
  if (!isNowSignedIn) {
    void navigateTo({ path: '/auth/sign-in', query: { redirect: route.fullPath } })
  }
})

function toggleTheme() {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}

function openNotifications() {
  isNotificationsOpen.value = true
}

async function signOut() {
  const error = await authStore.signOut()

  if (error) {
    toast.add({ title: 'Could not sign out', description: error, color: 'error' })
  }
}

const mainItems: NavigationMenuItem[] = [
  { label: 'Dashboard', icon: 'hugeicons:dashboard-square-01', to: '/app/dashboard' },
  { label: 'Orders', icon: 'hugeicons:package', badge: '46' },
  { label: 'Products', icon: 'hugeicons:tag-01' },
  { label: 'Customers', icon: 'hugeicons:user-group' },
  { label: 'Content', icon: 'hugeicons:image-01' },
  { label: 'Online Store', icon: 'hugeicons:store-01' }
]

const moreItems: NavigationMenuItem[] = [
  {
    label: 'Finances',
    icon: 'hugeicons:wallet-01',
    defaultOpen: true,
    children: [
      { label: 'Invoices' },
      { label: 'Transactions' },
      { label: 'Reports' }
    ]
  },
  { label: 'Analytics', icon: 'hugeicons:chart-01' },
  { label: 'Discounts', icon: 'hugeicons:discount-01' }
]

const footerItems = computed<NavigationMenuItem[]>(() => [
  { label: 'Notifications', icon: 'hugeicons:notification-03', badge: unreadCount.value || undefined, onSelect: openNotifications },
  { label: 'Settings', icon: 'hugeicons:settings-02' },
  { label: 'Help & Support', icon: 'hugeicons:help-circle' }
])

const profileItems = computed<DropdownMenuItem[][]>(() => [
  [
    { label: displayName.value, type: 'label' }
  ],
  [
    { label: 'Profile', icon: 'hugeicons:user' },
    { label: 'Billing', icon: 'hugeicons:credit-card' },
    { label: isDark.value ? 'Light mode' : 'Dark mode', icon: isDark.value ? 'hugeicons:sun-03' : 'hugeicons:moon-02', onSelect: toggleTheme }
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
