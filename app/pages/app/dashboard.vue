<template>
  <div
    class="
      mx-auto grid w-full max-w-400 gap-6
      xl:grid-cols-[1fr_24rem]
    "
  >
    <div class="min-w-0 space-y-6">
      <div
        class="
          flex flex-col gap-4
          sm:flex-row sm:items-end sm:justify-between
        "
      >
        <div>
          <h1
            class="
              text-2xl font-semibold text-highlighted
              sm:text-3xl
            "
          >
            {{ greeting }}, {{ firstName }}
          </h1>
          <p class="mt-1 text-muted">
            Here is {{ shop.name }} this month. {{ tasks.length }} things need you today.
          </p>
        </div>
        <div class="flex gap-2">
          <UButton
            icon="hugeicons:calendar-03"
            :label="shop.period"
            color="neutral"
            variant="outline"
          />
          <UButton
            icon="hugeicons:download-04"
            label="Export"
            color="neutral"
            variant="outline"
          />
        </div>
      </div>

      <div
        class="
          grid grid-cols-2 gap-3
          sm:gap-4
          2xl:grid-cols-4
        "
      >
        <InspiraCardSpotlight
          v-for="kpi in kpiCards"
          :key="kpi.label"
          gradient-color="color-mix(in oklab, var(--ui-primary) 16%, transparent)"
          :gradient-size="220"
          class="
            rounded-xl border border-default bg-default p-4
            sm:p-5
          "
          slot-class="w-full"
        >
          <p class="text-sm text-muted">
            {{ kpi.label }}
          </p>
          <p
            class="
              mt-2 text-2xl font-semibold text-highlighted tabular-nums
              sm:text-3xl
            "
          >
            {{ kpi.prefix }}<InspiraNumberTicker
              :value="kpi.value"
              :decimal-places="kpi.decimalPlaces"
              :duration="700"
              class="tracking-tight"
            />
          </p>
          <div class="mt-3 flex items-center justify-between gap-3">
            <span
              class="text-xs font-medium whitespace-nowrap"
              :class="kpi.isUp ? 'text-success' : 'text-error'"
            >{{ kpi.delta }} <span class="font-normal text-muted">vs {{ shop.previousMonth }}</span></span>
            <svg
              viewBox="0 0 100 32"
              preserveAspectRatio="none"
              class="h-6 w-full max-w-24 overflow-visible"
              aria-hidden="true"
            >
              <path
                :d="linePath(kpi.trend, SPARKLINE)"
                fill="none"
                :class="kpi.isUp ? 'stroke-success' : 'stroke-error'"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                vector-effect="non-scaling-stroke"
              />
            </svg>
          </div>
        </InspiraCardSpotlight>
      </div>

      <UCard>
        <div class="flex items-center justify-between gap-4">
          <div>
            <p class="font-semibold text-highlighted">
              {{ dailyMetrics[metric].title }}
            </p>
            <p class="text-sm text-muted">
              Best day: {{ chart.peak.item.label }}, {{ dailyMetrics[metric].format(chart.peak.item[metric]) }}
            </p>
          </div>
          <UTabs
            v-model="metric"
            :items="metricTabs"
            :content="false"
            size="xs"
          />
        </div>
        <div class="relative mt-6 h-55">
          <svg
            class="size-full"
            aria-hidden="true"
          >
            <rect
              v-for="bar in chart.bars"
              :key="bar.item.label"
              :x="`${bar.leftPercent}%`"
              :y="`${bar.topPercent}%`"
              :width="`${bar.widthPercent}%`"
              height="100%"
              rx="6"
              class="transition-colors"
              :class="bar.isPeak ? 'fill-primary' : `
                fill-primary/20
                hover:fill-primary/40
              `"
            />
          </svg>
          <div
            class="
              absolute mb-2 -translate-x-1/2 rounded-md bg-inverted px-2 py-1
              text-xs whitespace-nowrap text-inverted
            "
            :style="{ left: `${chart.peak.centerPercent}%`, bottom: `${100 - chart.peak.topPercent}%` }"
          >
            {{ chart.peak.item.label }} · {{ dailyMetrics[metric].format(chart.peak.item[metric]) }}
          </div>
        </div>
        <div class="relative mt-2 h-4 text-xs text-muted">
          <span
            v-for="(bar, index) in chart.bars"
            v-show="index % 2 === 0"
            :key="bar.item.label"
            class="absolute -translate-x-1/2"
            :style="{ left: `${bar.centerPercent}%` }"
          >{{ bar.item.day }}</span>
        </div>
      </UCard>

      <UCard variant="flush">
        <template #header>
          <div class="flex items-center justify-between">
            <p class="font-semibold text-highlighted">
              Recent orders
            </p>
            <UButton
              label="All orders"
              variant="link"
            />
          </div>
        </template>
        <UTable
          :data="orders"
          :columns="columns"
        >
          <template #customer-cell="{ row }">
            <div class="flex items-center gap-3">
              <UAvatar
                :alt="row.original.customer"
                size="sm"
              />
              <div>
                <p class="font-medium text-highlighted">
                  {{ row.original.customer }}
                </p>
                <p class="text-xs text-muted">
                  {{ row.original.items }}
                </p>
              </div>
            </div>
          </template>
          <template #status-cell="{ row }">
            <UBadge
              :label="row.original.status"
              :color="orderStatusColor[row.original.status]"
              variant="soft"
            />
          </template>
        </UTable>
      </UCard>
    </div>

    <aside class="space-y-4">
      <UCard>
        <div class="flex items-center gap-5">
          <InspiraAnimatedCircularProgressBar
            :value="goalPercent"
            :circle-stroke-width="9"
            gauge-primary-color="var(--ui-primary)"
            gauge-secondary-color="var(--ui-bg-accented)"
            class="size-24 shrink-0 text-xl text-highlighted"
          />
          <div>
            <p class="font-semibold text-highlighted">
              Monthly goal
            </p>
            <p class="mt-1 text-sm text-muted">
              {{ goalNote }}
            </p>
          </div>
        </div>
      </UCard>

      <UCard>
        <div class="flex items-center justify-between">
          <p class="font-semibold text-highlighted">
            Live activity
          </p>
          <span class="flex items-center gap-1.5 text-xs text-muted">
            <span
              class="
                size-2 animate-live rounded-full bg-success
                motion-reduce:animate-none
              "
            />
            Live
          </span>
        </div>
        <div
          class="
            -mx-4 mt-2 h-120 overflow-hidden
            mask-[linear-gradient(to_bottom,white_70%,transparent)] px-4 pt-2
          "
        >
          <InspiraAnimatedList
            v-slot="{ item }"
            :items="liveFeed"
            :delay="1100"
          >
            <InspiraNotification v-bind="item" />
          </InspiraAnimatedList>
        </div>
      </UCard>

      <UCard>
        <p class="font-semibold text-highlighted">
          Needs you today
        </p>
        <ul class="mt-4 divide-y divide-default">
          <li
            v-for="task in tasks"
            :key="task.title"
            class="
              flex items-start gap-3 py-3
              first:pt-0
              last:pb-0
            "
          >
            <UIcon
              :name="task.icon"
              class="mt-0.5 size-5 shrink-0 text-muted"
            />
            <div class="min-w-0 flex-1">
              <p class="text-sm font-medium text-highlighted">
                {{ task.title }}
              </p>
              <p class="text-sm text-muted">
                {{ task.detail }}
              </p>
            </div>
            <UButton
              :label="task.action"
              size="xs"
              color="neutral"
              variant="outline"
            />
          </li>
        </ul>
      </UCard>
    </aside>
  </div>
</template>

<script lang="ts" setup>
import type { TableColumn } from '@nuxt/ui'
import { barLayout, linePath } from '~/lib/showcase/chart'
import { activityFeed, dailyMetrics, dailySales, greetingFor, kpis, liveEventColors, monthlyGoal, orderStatusColor, orders, shop, tasks } from '~/lib/showcase/dashboard'
import { percent, percentOf, usd } from '~/lib/showcase/format'
import type { DailyMetric, Order } from '~/lib/showcase/dashboard'

definePageMeta({
  layout: 'app'
})

const SPARKLINE = { width: 100, height: 32, inset: 2 }

const { user } = storeToRefs(useAuthStore())
const metric = ref<DailyMetric>('revenue')

const greeting = greetingFor(new Date().getHours())
const firstName = computed(() => user.value?.name.split(' ')[0] || 'there')
const goalPercent = percentOf(monthlyGoal.earned, monthlyGoal.target)
const goalNote = `${usd(monthlyGoal.earned)} of ${usd(monthlyGoal.target)}. ${monthlyGoal.paceNote}`
const liveFeed = activityFeed(liveEventColors)
const kpiCards = Object.values(kpis).map(kpi => ({ ...kpi, isUp: kpi.changePercent > 0, delta: percent(kpi.changePercent, 'exceptZero') }))

const metricTabs = (Object.keys(dailyMetrics) as DailyMetric[]).map(key => ({ label: dailyMetrics[key].label, value: key }))

const chart = computed(() => barLayout(dailySales, day => day[metric.value], { gapPercent: 1.5, headroom: 1.1 }))

const columns: TableColumn<Order>[] = [
  { accessorKey: 'id', header: 'Order' },
  { accessorKey: 'customer', header: 'Customer' },
  { accessorKey: 'placed', header: 'Placed' },
  { accessorKey: 'total', header: 'Total', cell: ({ row }) => usd(row.original.total, 2) },
  { accessorKey: 'status', header: 'Status' }
]
</script>
