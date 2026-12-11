<template>
  <UDashboardPanel id="dashboard">
    <template #header>
      <UDashboardNavbar title="Dashboard">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
        <template #right>
          <UButton
            icon="hugeicons:download-04"
            label="Export"
          />
        </template>
      </UDashboardNavbar>

      <UDashboardToolbar>
        <UFieldGroup>
          <UButton
            icon="hugeicons:calendar-03"
            label="Jan 1, 2025 - Feb 1, 2025"
            color="neutral"
            variant="outline"
          />
          <UButton
            label="Last 30 days"
            trailing-icon="hugeicons:arrow-down-01"
            color="neutral"
            variant="outline"
          />
        </UFieldGroup>
      </UDashboardToolbar>
    </template>

    <template #body>
      <div
        class="
          grid grid-cols-1 gap-4
          sm:grid-cols-2
          lg:grid-cols-4
        "
      >
        <UCard
          v-for="stat in stats"
          :key="stat.label"
        >
          <div class="flex items-start justify-between">
            <p class="text-sm text-muted">
              {{ stat.label }}
            </p>
            <UAvatar
              :icon="stat.icon"
              color="primary"
            />
          </div>
          <div class="mt-4 flex items-end justify-between gap-2">
            <p class="text-3xl font-bold tracking-tight text-highlighted">
              {{ stat.value }}
            </p>
            <UBadge
              :label="stat.delta"
              :icon="stat.isUp ? 'hugeicons:arrow-up-right-01' : 'hugeicons:arrow-down-right-01'"
              :color="stat.isUp ? 'success' : 'error'"
              variant="soft"
            />
          </div>
          <p class="mt-1 text-xs text-muted">
            vs {{ stat.previous }} last period
          </p>
        </UCard>
      </div>
    </template>
  </UDashboardPanel>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'app'
})

const stats = [
  { label: 'Page Views', value: '16,431', delta: '+15.3%', isUp: true, previous: '14,253', icon: 'hugeicons:view' },
  { label: 'Visitors', value: '6,225', delta: '+6.4%', isUp: true, previous: '5,732', icon: 'hugeicons:user-group' },
  { label: 'Click', value: '2,832', delta: '-15.3%', isUp: false, previous: '3,294', icon: 'hugeicons:cursor-01' },
  { label: 'Orders', value: '1,224', delta: '+6.4%', isUp: true, previous: '1,106', icon: 'hugeicons:package' }
]
</script>
