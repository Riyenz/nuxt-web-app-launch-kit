<template>
  <div class="bg-default text-default">
    <section
      id="home"
      class="
        p-2
        sm:p-3
      "
    >
      <div
        class="
          relative overflow-hidden rounded-3xl border border-default
          bg-primary-50/60
          dark:bg-primary-950/40
        "
      >
        <div
          class="
            pointer-events-none absolute -bottom-48 -left-24 size-136
            rounded-full bg-primary-200/60 blur-3xl
            dark:bg-primary-800/30
          "
        />
        <div
          class="
            pointer-events-none absolute -right-24 -bottom-40 size-120
            rounded-full bg-primary-100 blur-3xl
            dark:bg-primary-900/30
          "
        />

        <header
          class="
            relative mx-auto flex h-20 max-w-6xl items-center justify-between
            gap-4 px-4
            sm:px-8
          "
        >
          <NuxtLink
            to="/"
            class="flex items-center gap-2"
          >
            <img
              src="/logo.svg"
              alt=""
              class="size-8"
            >
            <span class="text-xl font-semibold tracking-tight text-highlighted">{{ product.name }}</span>
          </NuxtLink>
          <nav
            class="
              hidden items-center gap-1 rounded-full border border-default
              bg-default p-1 text-sm
              lg:flex
            "
          >
            <NuxtLink
              v-for="(link, index) in siteNav"
              :key="link.label"
              :to="link.to"
              class="rounded-full px-4 py-1.5"
              :class="index === 0 ? 'bg-elevated font-medium text-highlighted' : `
                text-muted
                hover:text-highlighted
              `"
            >
              {{ link.label }}
            </NuxtLink>
          </nav>
          <div class="flex items-center gap-2">
            <div
              v-if="!isSignedIn"
              class="
                hidden
                sm:block
              "
            >
              <UButton
                to="/auth/sign-in"
                label="Sign in"
                color="neutral"
                variant="ghost"
              />
            </div>
            <UButton
              :to="isSignedIn ? '/app/dashboard' : '/auth/sign-up'"
              :label="isSignedIn ? 'Dashboard' : 'Get started'"
            />
          </div>
        </header>

        <div
          class="
            relative mx-auto max-w-4xl px-4 pt-12 text-center
            sm:pt-16
          "
        >
          <div class="inline-flex items-center gap-3 text-sm text-muted">
            <span class="flex -space-x-0.5">
              <span
                v-for="(initials, index) in repeatCustomers"
                :key="initials"
                class="
                  flex size-6 items-center justify-center rounded-full
                  text-[9px] font-semibold text-white ring ring-default
                "
                :class="avatarTones[index]"
              >{{ initials }}</span>
            </span>
            <span><span class="font-medium text-highlighted">{{ product.shopCount }}</span> run on {{ product.name }}</span>
          </div>
          <InspiraBlurReveal
            :delay="0.15"
            :duration="0.7"
            blur="10px"
            :y-offset="12"
          >
            <h1
              class="
                mt-6 text-4xl/tight font-semibold tracking-tight
                text-highlighted
                sm:text-6xl/[1.1]
              "
            >
              Keep your <span class="text-primary">orders</span> on track,
              <br
                class="
                  hidden
                  sm:block
                "
              >
              one click at a time
            </h1>
            <p
              class="
                mx-auto mt-5 max-w-xl text-muted
                sm:text-lg
              "
            >
              {{ product.name }} puts the orders, stock and payouts of your online shop in one calm dashboard, so you always know what needs you today.
            </p>
          </InspiraBlurReveal>
          <div
            class="
              mt-8 flex flex-col gap-3
              sm:flex-row sm:items-center sm:justify-center
            "
          >
            <InspiraShimmerButton
              :to="primaryCta.to"
              background="var(--ui-primary)"
              shimmer-color="#ffffff"
              shimmer-size="2px"
              shimmer-duration="2.4s"
              class="
                h-12 w-full px-7 text-base font-medium text-white
                sm:w-auto sm:min-w-44
                dark:text-white
              "
            >
              <span
                class="
                  pointer-events-none absolute inset-y-0 -left-1/2 w-1/3
                  -skew-x-12 animate-sheen bg-white/30
                  motion-reduce:animate-none
                "
              />
              {{ primaryCta.label }}
            </InspiraShimmerButton>
            <div class="sm:min-w-44">
              <UButton
                to="/#pricing"
                label="See pricing"
                color="neutral"
                variant="outline"
                size="xl"
                block
              />
            </div>
          </div>

          <span
            v-for="(cursor, index) in heroCursors"
            :key="cursor.name"
            class="
              absolute hidden animate-drift items-start gap-0.5
              motion-reduce:animate-none
              md:flex
            "
            :class="cursor.position"
            :style="{ animationDelay: `${index * -1.3}s` }"
          >
            <UIcon
              name="hugeicons:cursor-01"
              class="size-4 -scale-x-100"
              :class="cursor.text"
            />
            <span
              class="
                mt-3 rounded-full px-2.5 py-0.5 text-xs font-medium text-white
              "
              :class="cursor.bg"
            >{{ cursor.name }}</span>
          </span>
        </div>

        <div
          class="
            relative mx-auto mt-10 h-132 max-w-sm px-4
            md:hidden
          "
        >
          <InspiraRipple
            :base-circle-size="240"
            :space-between-circle="80"
            :number-of-circles="4"
            :base-circle-opacity="0.5"
            :circle-opacity-downgrade-ratio="0.1"
            circle-class="border-primary/25 bg-primary/5"
            class="top-24"
          />
          <InspiraIphoneMockup
            :width="248"
            class="mx-auto drop-shadow-2xl"
          >
            <div
              class="
                pointer-events-none relative flex h-full flex-col text-left
                select-none
              "
              inert
            >
              <div
                class="
                  flex h-12 items-center justify-between px-9 pt-3 text-base
                  font-semibold text-highlighted
                "
              >
                <span>9:41</span>
                <span class="flex items-center gap-1.5">
                  <UIcon
                    name="hugeicons:signal-full-02"
                    class="size-5"
                  />
                  <UIcon
                    name="hugeicons:wifi-02"
                    class="size-5"
                  />
                  <UIcon
                    name="hugeicons:battery-full"
                    class="size-6"
                  />
                </span>
              </div>

              <div class="mt-5 flex items-center justify-between px-6">
                <div class="flex items-center gap-3">
                  <img
                    src="/logo.svg"
                    alt="Stockroom"
                    class="size-10"
                  >
                  <div class="leading-tight">
                    <p class="text-lg font-semibold text-highlighted">
                      {{ shop.name }}
                    </p>
                    <p class="text-sm text-muted">
                      Friday, 11 Dec
                    </p>
                  </div>
                </div>
                <div
                  class="
                    relative flex size-12 items-center justify-center
                    rounded-full bg-elevated text-highlighted
                  "
                >
                  <UIcon
                    name="hugeicons:notification-02"
                    class="size-6"
                  />
                  <span
                    class="
                      absolute top-2.5 right-3 size-2.5 rounded-full bg-primary
                      ring-2 ring-default
                    "
                  />
                </div>
              </div>

              <p
                class="
                  mt-6 px-6 text-3xl font-semibold tracking-tight
                  text-highlighted
                "
              >
                Good morning, Maya
              </p>

              <div class="mx-6 mt-5 rounded-3xl bg-primary-950 p-5 text-white">
                <div class="flex items-center justify-between">
                  <p class="text-base text-primary-200">
                    Revenue this month
                  </p>
                  <span
                    class="
                      rounded-full bg-white/10 px-3 py-1 text-sm
                      text-primary-100
                    "
                  >December</span>
                </div>
                <p class="mt-2 text-5xl font-semibold tracking-tight">
                  $<InspiraNumberTicker
                    :decimal-places="0"
                    :value="48210"
                    :duration="900"
                    class="text-white!"
                  />
                </p>
                <p class="mt-2 flex items-center gap-2 text-base">
                  <span
                    class="
                      flex items-center gap-1 rounded-full bg-primary-500 px-2.5
                      py-0.5 font-medium text-white
                    "
                  >
                    <UIcon
                      name="hugeicons:arrow-up-right-01"
                      class="size-4"
                    />12.4%
                  </span>
                  <span class="text-primary-200">vs November</span>
                </p>
                <svg
                  viewBox="0 0 310 88"
                  preserveAspectRatio="none"
                  class="mt-4 h-[88px] w-full overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="phone-revenue-fill"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0"
                        :style="{ stopColor: 'var(--ui-color-primary-400)', stopOpacity: 0.45 }"
                      />
                      <stop
                        offset="1"
                        :style="{ stopColor: 'var(--ui-color-primary-400)', stopOpacity: 0 }"
                      />
                    </linearGradient>
                  </defs>
                  <path
                    :d="phoneChart.area"
                    fill="url(#phone-revenue-fill)"
                    class="
                      animate-appear
                      motion-reduce:animate-none
                    "
                  />
                  <path
                    :d="phoneChart.line"
                    pathLength="1"
                    fill="none"
                    stroke-width="3"
                    stroke-linecap="round"
                    class="
                      animate-draw stroke-primary-300
                      motion-reduce:animate-none
                    "
                  />
                  <circle
                    :cx="phoneChart.end.x"
                    :cy="phoneChart.end.y"
                    r="6"
                    stroke-width="3"
                    class="
                      animate-appear fill-white stroke-primary-400
                      motion-reduce:animate-none
                    "
                  />
                </svg>
              </div>

              <div class="mx-6 mt-4 grid grid-cols-2 gap-3">
                <div
                  v-for="stat in phoneStats"
                  :key="stat.label"
                  class="
                    rounded-2xl bg-primary-50 p-4
                    dark:bg-primary-950/40
                  "
                >
                  <div
                    class="
                      flex size-10 items-center justify-center rounded-xl
                      bg-primary text-white
                    "
                  >
                    <UIcon
                      :name="stat.icon"
                      class="size-5"
                    />
                  </div>
                  <p class="mt-3 text-sm text-toned">
                    {{ stat.label }}
                  </p>
                  <p
                    class="text-2xl font-semibold text-highlighted tabular-nums"
                  >
                    {{ stat.value }}
                  </p>
                </div>
              </div>

              <div class="mt-6 flex items-center justify-between px-6">
                <p class="text-xl font-semibold text-highlighted">
                  Latest orders
                </p>
                <p class="text-base font-medium text-primary">
                  See all
                </p>
              </div>
              <ul class="mt-2 px-6">
                <li
                  v-for="(order, index) in latestOrders"
                  :key="order.id"
                  class="flex items-center gap-3 border-b border-default py-3"
                >
                  <span
                    class="
                      flex size-12 shrink-0 items-center justify-center
                      rounded-full text-base font-semibold text-white
                    "
                    :class="avatarTones[index]"
                  >{{ initialsOf(order.customer) }}</span>
                  <span class="min-w-0 flex-1">
                    <span class="block text-lg font-medium text-highlighted">{{ order.customer }}</span>
                    <span class="block truncate text-sm text-muted">{{ order.items }}</span>
                  </span>
                  <span class="text-right">
                    <span
                      class="
                        block text-lg font-semibold text-highlighted
                        tabular-nums
                      "
                    >{{ order.total }}</span>
                    <span
                      class="block text-sm font-medium"
                      :class="order.status === 'Unfulfilled' ? 'text-primary' : `
                        text-muted
                      `"
                    >{{ order.status === 'Unfulfilled' ? 'To pack' : order.status }}</span>
                  </span>
                </li>
              </ul>

              <div
                class="
                  absolute inset-x-0 bottom-0 border-t border-default bg-default
                  pt-3 pb-9
                "
              >
                <div class="grid grid-cols-4 px-4">
                  <span
                    v-for="tab in phoneTabs"
                    :key="tab.label"
                    class="flex flex-col items-center gap-1 text-sm font-medium"
                    :class="tab.isActive ? 'text-primary' : 'text-muted'"
                  >
                    <UIcon
                      :name="tab.icon"
                      class="size-7"
                    />
                    {{ tab.label }}
                  </span>
                </div>
                <span
                  class="
                    absolute bottom-2.5 left-1/2 h-1.5 w-36 -translate-x-1/2
                    rounded-full bg-inverted
                  "
                />
              </div>

              <div
                class="
                  absolute inset-x-3 top-14 flex animate-push items-center gap-3
                  rounded-3xl bg-default p-3.5 shadow-xl ring-1 ring-default
                  motion-reduce:animate-none
                "
              >
                <div
                  class="
                    flex size-12 shrink-0 items-center justify-center rounded-xl
                    bg-primary-50
                    dark:bg-primary-950
                  "
                >
                  <img
                    src="/logo.svg"
                    alt="Stockroom"
                    class="size-8"
                  >
                </div>
                <div class="min-w-0 flex-1">
                  <p
                    class="
                      flex items-center justify-between text-base font-semibold
                      text-highlighted
                    "
                  >
                    New order #2049
                    <span class="text-sm font-normal text-muted">now</span>
                  </p>
                  <p class="truncate text-base text-toned">
                    Jane Cooper · linen apron, 2 mugs · $86.00
                  </p>
                </div>
              </div>
            </div>
          </InspiraIphoneMockup>
          <span
            class="
              absolute top-26 right-0 flex animate-drift items-start gap-0.5
              motion-reduce:animate-none
            "
          >
            <UIcon
              name="hugeicons:cursor-01"
              class="
                size-4 -scale-x-100 text-primary-950
                dark:text-primary-200
              "
            />
            <span
              class="
                mt-3 rounded-full bg-primary-950 px-2.5 py-0.5 text-xs
                font-medium text-white
              "
            >Devon</span>
          </span>
          <span
            class="
              absolute bottom-24 left-0 flex animate-drift items-start gap-0.5
              [animation-delay:-4s]
              motion-reduce:animate-none
            "
          >
            <UIcon
              name="hugeicons:cursor-01"
              class="size-4 text-primary-400"
            />
            <span
              class="
                mt-3 rounded-full bg-primary-400 px-2.5 py-0.5 text-xs
                font-medium text-white
              "
            >Kristin</span>
          </span>
        </div>

        <div
          class="
            relative mx-auto mt-12 hidden h-144 max-w-6xl px-8
            md:block
          "
        >
          <InspiraSafariMockup
            url="app.stockroom.shop/dashboard"
            class="
              pointer-events-none mx-auto h-auto w-full max-w-5xl
              drop-shadow-2xl select-none
            "
            inert
          >
            <UColorModeImage
              light="/landing/dashboard-light.png"
              dark="/landing/dashboard-dark.png"
              alt="The Stockroom dashboard for Northwind Goods: revenue, orders, a revenue by day chart, the monthly goal and live activity"
              width="1200"
              height="700"
            />
          </InspiraSafariMockup>
          <div
            class="
              absolute top-40 left-0 w-64 animate-drift rounded-2xl border
              border-default bg-default p-4 text-left shadow-xl
              motion-reduce:animate-none
              lg:left-2
            "
          >
            <div class="flex items-center gap-2">
              <div
                class="
                  flex size-8 items-center justify-center rounded-lg bg-elevated
                "
              >
                <UIcon
                  name="hugeicons:chart-up"
                  class="size-4 text-highlighted"
                />
              </div>
              <div>
                <p class="text-sm font-medium text-highlighted">
                  Revenue today
                </p>
                <p class="text-xs text-muted">
                  Across 3 channels
                </p>
              </div>
            </div>
            <p
              class="
                mt-3 flex items-center gap-2 text-2xl font-semibold
                text-highlighted
              "
            >
              <span>$<InspiraNumberTicker
                :decimal-places="0"
                :value="2950"
                :duration="900"
                class="text-highlighted!"
              /></span>
              <UBadge
                label="+18%"
                color="primary"
                variant="subtle"
                size="sm"
              />
            </p>
            <div
              class="
                mt-3 flex items-center justify-between rounded-xl bg-muted p-3
              "
            >
              <div>
                <p class="text-sm font-medium text-highlighted">
                  Repeat customers
                </p>
                <span class="mt-2 flex -space-x-1.5">
                  <span
                    v-for="(initials, index) in repeatCustomers"
                    :key="initials"
                    class="
                      flex size-7 items-center justify-center rounded-full
                      text-[10px] font-semibold text-white ring-2 ring-default
                    "
                    :class="avatarTones[index]"
                  >{{ initials }}</span>
                </span>
              </div>
              <UIcon
                name="hugeicons:arrow-up-right-01"
                class="size-5 text-muted"
              />
            </div>
          </div>

          <div
            class="
              absolute top-72 right-0 w-64 animate-drift rounded-2xl border
              border-default bg-default p-4 text-left shadow-xl
              [animation-delay:-2s]
              motion-reduce:animate-none
              lg:right-2
            "
          >
            <p class="text-sm font-medium text-highlighted">
              Payout on its way
            </p>
            <div class="mt-3 space-y-2">
              <div
                class="
                  flex items-center justify-between rounded-xl border
                  border-default px-3 py-2.5 text-sm
                "
              >
                <span class="text-muted">Amount</span>
                <span class="font-semibold text-highlighted">$1,920.00</span>
              </div>
              <div
                class="
                  flex items-center justify-between rounded-xl border
                  border-default px-3 py-2.5 text-sm
                "
              >
                <span class="text-muted">Arrives</span>
                <span class="font-semibold text-highlighted">Fri, Dec 12</span>
              </div>
            </div>
            <div class="mt-3">
              <UButton
                :to="primaryCta.to"
                label="View payout"
                block
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-10">
      <p class="text-center text-sm text-muted">
        Works with the places you already sell
      </p>
      <InspiraMarquee
        pause-on-hover
        class="
          mt-4
          mask-[linear-gradient(to_right,transparent,white_15%,white_85%,transparent)]
          [--duration:28s] [--gap:3.5rem]
        "
      >
        <div
          v-for="channel in channels"
          :key="channel.name"
          class="flex items-center gap-2 text-lg font-semibold text-muted"
        >
          <UIcon
            :name="channel.icon"
            class="size-5"
          />
          {{ channel.name }}
        </div>
      </InspiraMarquee>
    </section>

    <section
      id="features"
      class="
        mx-auto max-w-6xl scroll-mt-4 px-4 pt-20 pb-12
        sm:px-8
      "
    >
      <p class="flex items-center gap-2 text-sm font-medium text-primary">
        <span class="size-1.5 rounded-full bg-primary" />
        Features
      </p>
      <div
        class="
          mt-3 grid gap-4
          lg:grid-cols-2 lg:items-end
        "
      >
        <h2
          class="
            text-3xl/tight font-semibold text-highlighted
            sm:text-4xl/tight
          "
        >
          Everything a small shop needs to run itself
        </h2>
        <p
          class="
            text-muted
            lg:justify-self-end lg:text-right
          "
        >
          Built with shop owners who pack their own orders. No setup project, no spreadsheet, no plugin hunt.
        </p>
      </div>
      <div
        class="
          mt-10 grid gap-4
          md:grid-cols-3
        "
      >
        <InspiraCardSpotlight
          v-for="feature in features"
          :key="feature.title"
          :gradient-color="featureTones[feature.tone].glow"
          :gradient-size="260"
          :gradient-opacity="1"
          class="rounded-3xl border-0 p-0"
          :class="featureTones[feature.tone].card"
          slot-class="flex h-full w-full flex-col"
        >
          <div
            class="h-48 overflow-hidden px-6 pt-6"
            :class="feature.tone === 'deep' ? '' : `
              mask-[linear-gradient(to_bottom,white_62%,transparent)]
            `"
            inert
          >
            <div
              v-if="feature.tone === 'light'"
              class="rounded-xl bg-default p-4 shadow-sm"
            >
              <div class="flex items-center justify-between text-xs">
                <span class="font-medium text-highlighted">Today's orders</span>
                <span class="font-medium text-primary">12 to pack</span>
              </div>
              <ul class="mt-2 divide-y divide-default">
                <li
                  v-for="(order, index) in latestOrders"
                  :key="order.id"
                  class="flex items-center gap-2.5 py-2 text-sm"
                >
                  <span
                    class="
                      flex size-7 shrink-0 items-center justify-center
                      rounded-md bg-primary-50 text-primary-950
                      dark:bg-primary-950 dark:text-primary-100
                    "
                  >
                    <UIcon
                      :name="channels[index]!.icon"
                      class="size-3.5"
                    />
                  </span>
                  <span class="flex-1 truncate text-highlighted">{{ order.customer }}</span>
                  <span class="text-toned tabular-nums">{{ order.total }}</span>
                </li>
              </ul>
            </div>

            <div
              v-else-if="feature.tone === 'mid'"
              class="rounded-xl bg-default p-4 shadow-sm"
            >
              <p class="text-xs font-medium text-highlighted">
                Running low
              </p>
              <ul class="mt-1 space-y-3">
                <li
                  v-for="item in lowStock"
                  :key="item.name"
                  class="text-sm"
                >
                  <div class="mt-2 flex items-center justify-between">
                    <span class="text-highlighted">{{ item.name }}</span>
                    <span
                      class="
                        text-xs font-medium text-primary-700
                        dark:text-primary-300
                      "
                    >{{ item.left }} left</span>
                  </div>
                  <div
                    class="
                      mt-1.5 h-1.5 rounded-full bg-primary-100
                      dark:bg-primary-900
                    "
                  >
                    <div
                      class="h-full rounded-full bg-primary-600"
                      :style="{ width: `${item.stockPercent}%` }"
                    />
                  </div>
                  <p class="mt-1 text-xs text-toned">
                    {{ item.note }}
                  </p>
                </li>
              </ul>
            </div>

            <div
              v-else
              ref="payoutCard"
              class="relative"
            >
              <div class="flex items-center justify-between gap-3">
                <p class="text-sm text-primary-200">
                  Next payout
                </p>
                <span
                  class="
                    rounded-md bg-white/10 px-2 py-1 text-xs font-medium
                    text-primary-100
                  "
                >Arrives Mon 14 Dec</span>
              </div>
              <p class="mt-2 text-3xl font-semibold text-white tabular-nums">
                $<InspiraNumberTicker
                  :decimal-places="0"
                  :value="1920"
                  :duration="900"
                  class="text-white!"
                />.00
              </p>
              <div class="mt-6 flex items-start justify-between">
                <div class="flex w-20 flex-col items-center gap-2">
                  <div
                    ref="payoutFrom"
                    class="
                      relative z-10 flex size-11 items-center justify-center
                      rounded-xl bg-white
                    "
                  >
                    <img
                      src="/logo.svg"
                      alt="Stockroom"
                      class="size-7"
                    >
                  </div>
                  <span class="text-xs text-primary-200">{{ product.name }}</span>
                </div>
                <span
                  class="
                    mt-3 rounded-md bg-primary-900 px-2 py-0.5 text-xs
                    text-primary-100
                  "
                >Day 1 of 2</span>
                <div class="flex w-20 flex-col items-center gap-2">
                  <div
                    ref="payoutTo"
                    class="
                      relative z-10 flex size-11 items-center justify-center
                      rounded-xl bg-white text-primary-950
                    "
                  >
                    <UIcon
                      name="hugeicons:bank"
                      class="size-5"
                    />
                  </div>
                  <span class="text-xs text-primary-200">Your bank</span>
                </div>
              </div>
              <InspiraAnimatedBeam
                v-if="payoutCard?.[0] && payoutFrom?.[0] && payoutTo?.[0]"
                :container-ref="payoutCard[0]"
                :from-ref="payoutFrom[0]"
                :to-ref="payoutTo[0]"
                :curvature="-26"
                :duration="3.5"
                :beam-length="40"
                easing="linear"
                :path-width="3"
                :path-opacity="0.22"
                path-color="#ffffff"
                gradient-start-color="#ffffff"
                gradient-stop-color="var(--ui-color-primary-300)"
              />
            </div>
          </div>

          <div class="flex flex-1 flex-col px-6 pt-4 pb-6">
            <p
              class="text-lg font-semibold"
              :class="featureTones[feature.tone].title"
            >
              {{ feature.title }}
            </p>
            <p
              class="mt-2 flex-1 text-sm"
              :class="featureTones[feature.tone].body"
            >
              {{ feature.description }}
            </p>
            <NuxtLink
              :to="feature.to"
              class="
                mt-6 inline-flex items-center gap-1 text-sm font-medium
                hover:underline
              "
              :class="featureTones[feature.tone].link"
            >
              Learn more
              <UIcon
                name="hugeicons:arrow-right-02"
                class="size-4"
              />
            </NuxtLink>
          </div>
        </InspiraCardSpotlight>
      </div>
    </section>

    <section
      class="
        mx-auto max-w-3xl px-4 py-12 text-center
        sm:px-8
      "
    >
      <h2
        class="
          text-3xl/tight font-semibold text-highlighted
          sm:text-4xl/tight
        "
      >
        Keep your shop organised and on track to grow
      </h2>
      <p class="mx-auto mt-4 max-w-xl text-muted">
        Clear numbers, fewer tabs and a short list of what needs you. {{ product.name }} keeps the busy work out of your day.
      </p>
    </section>

    <section
      class="
        mx-auto max-w-6xl space-y-20 px-4 py-12
        sm:space-y-28 sm:px-8
      "
    >
      <div
        :id="featureRows[0]!.id"
        class="
          grid scroll-mt-8 items-center gap-10
          md:grid-cols-2
        "
      >
        <div>
          <h3
            class="
              text-3xl/tight font-semibold text-highlighted
              sm:text-4xl/tight
            "
          >
            {{ featureRows[0]!.title }}
          </h3>
          <p class="mt-4 text-muted">
            {{ featureRows[0]!.body }}
          </p>
          <div class="mt-6">
            <UAccordion
              :items="featureRows[0]!.items"
              :default-value="featureRows[0]!.openItem"
            />
          </div>
        </div>
        <div
          class="
            h-104 overflow-hidden rounded-3xl bg-primary/10 p-5
            sm:p-8
          "
        >
          <div
            class="
              -mx-4 -mt-2 h-[calc(100%+0.5rem)] overflow-hidden
              mask-[linear-gradient(to_bottom,white_80%,transparent)] px-4 pt-2
            "
          >
            <InspiraAnimatedList :delay="1100">
              <InspiraNotification
                v-for="item in brandEvents"
                :key="item.name"
                v-bind="item"
              />
            </InspiraAnimatedList>
          </div>
        </div>
      </div>

      <div
        :id="featureRows[1]!.id"
        class="
          grid scroll-mt-8 items-center gap-10
          md:grid-cols-2
        "
      >
        <div
          class="
            rounded-3xl bg-primary-950 p-5
            sm:p-8
            md:order-first
          "
        >
          <div
            class="
              relative overflow-hidden rounded-2xl bg-default p-5 shadow-sm
            "
          >
            <InspiraBorderBeam
              :size="200"
              :duration="9"
              :border-width="1.5"
              color-from="var(--ui-primary)"
              color-to="var(--ui-color-primary-200)"
            />
            <div class="flex items-center justify-between">
              <p class="font-semibold text-highlighted">
                Top customers this month
              </p>
              <div
                class="
                  flex size-8 items-center justify-center rounded-full
                  bg-inverted text-inverted
                "
              >
                <UIcon
                  name="hugeicons:arrow-up-right-01"
                  class="size-4"
                />
              </div>
            </div>
            <ul class="mt-4 space-y-2">
              <li
                v-for="customer in topCustomers"
                :key="customer.name"
                class="flex items-center gap-3 rounded-xl bg-muted p-3"
              >
                <UAvatar :alt="customer.name" />
                <div class="min-w-0 flex-1">
                  <p class="text-sm font-medium text-highlighted">
                    {{ customer.name }}
                  </p>
                  <p class="text-xs text-muted">
                    {{ customer.detail }}
                  </p>
                </div>
                <span
                  class="text-sm font-semibold text-highlighted tabular-nums"
                >
                  $<InspiraNumberTicker
                    :decimal-places="0"
                    :value="customer.amount"
                    :duration="900"
                    class="text-highlighted!"
                  />
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div>
          <h3
            class="
              text-3xl/tight font-semibold text-highlighted
              sm:text-4xl/tight
            "
          >
            {{ featureRows[1]!.title }}
          </h3>
          <p class="mt-4 text-muted">
            {{ featureRows[1]!.body }}
          </p>
          <div class="mt-6">
            <UAccordion
              :items="featureRows[1]!.items"
              :default-value="featureRows[1]!.openItem"
            />
          </div>
        </div>
      </div>

      <div
        :id="featureRows[2]!.id"
        class="
          grid scroll-mt-8 items-center gap-10
          md:grid-cols-2
        "
      >
        <div>
          <h3
            class="
              text-3xl/tight font-semibold text-highlighted
              sm:text-4xl/tight
            "
          >
            {{ featureRows[2]!.title }}
          </h3>
          <p class="mt-4 text-muted">
            {{ featureRows[2]!.body }}
          </p>
          <div class="mt-6">
            <UAccordion
              :items="featureRows[2]!.items"
              :default-value="featureRows[2]!.openItem"
            />
          </div>
        </div>
        <div
          class="
            relative flex h-104 items-center justify-center overflow-hidden
            rounded-3xl bg-primary-50
            dark:bg-primary-950/40
          "
        >
          <div
            class="
              z-10 flex size-16 items-center justify-center rounded-2xl
              bg-default shadow-lg
            "
          >
            <img
              src="/logo.svg"
              alt="Stockroom"
              class="size-10"
            >
          </div>
          <InspiraOrbit
            v-for="(channel, index) in innerOrbit"
            :key="channel.name"
            :radius="84"
            :duration="24"
            :delay="index * 8"
            :path="index === 0"
            class="size-11"
          >
            <div
              class="
                flex size-11 items-center justify-center rounded-full border
                border-default bg-default shadow-sm
              "
              :title="channel.name"
            >
              <UIcon
                :name="channel.icon"
                class="size-5 text-highlighted"
              />
            </div>
          </InspiraOrbit>
          <InspiraOrbit
            v-for="(channel, index) in outerOrbit"
            :key="channel.name"
            :radius="150"
            :duration="32"
            :delay="index * 32 / 3"
            :path="index === 0"
            direction="reverse"
            class="size-12"
          >
            <div
              class="
                flex size-12 items-center justify-center rounded-full border
                border-default bg-default shadow-sm
              "
              :title="channel.name"
            >
              <UIcon
                :name="channel.icon"
                class="size-5 text-highlighted"
              />
            </div>
          </InspiraOrbit>
          <div
            class="
              absolute inset-x-4 bottom-4 z-20 flex items-center gap-3
              rounded-lg border border-default bg-default px-3 py-2.5 shadow-md
              sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-64
            "
          >
            <div
              class="
                flex size-9 shrink-0 items-center justify-center rounded-md
                bg-primary-950 text-white
              "
            >
              <UIcon
                name="hugeicons:security-check"
                class="size-5"
              />
            </div>
            <div class="min-w-0 flex-1">
              <p class="text-sm font-medium text-highlighted">
                Payment secured
              </p>
              <p class="truncate text-xs text-muted">
                Checked by Stripe · 2,400 shops
              </p>
            </div>
            <span class="text-sm font-semibold text-primary">$86.00</span>
          </div>
        </div>
      </div>
    </section>

    <section
      id="pricing"
      class="
        mx-auto max-w-6xl scroll-mt-4 px-4 py-20
        sm:px-8
      "
    >
      <p class="flex items-center gap-2 text-sm font-medium text-primary">
        <span class="size-1.5 rounded-full bg-primary" />
        Pricing
      </p>
      <div
        class="
          mt-3 grid gap-6
          lg:grid-cols-2 lg:items-end
        "
      >
        <h2
          class="
            text-3xl/tight font-semibold text-highlighted
            sm:text-4xl/tight
          "
        >
          Pricing that grows with your shop
        </h2>
        <div
          class="
            flex flex-col gap-4
            lg:items-end
          "
        >
          <p
            class="
              text-muted
              lg:text-right
            "
          >
            Start free for 14 days. Change or cancel your plan at any time.
          </p>
          <div class="inline-flex items-center gap-3">
            <UTabs
              v-model="period"
              :items="periodTabs"
              :content="false"
            />
            <span class="text-sm font-medium text-primary">2 months free yearly</span>
          </div>
        </div>
      </div>

      <div
        class="
          mt-10 grid gap-x-10 gap-y-4 border-y border-default py-6
          md:grid-cols-[18rem_1fr] md:items-center
        "
      >
        <div>
          <p class="text-sm text-muted">
            How many orders do you get a month?
          </p>
          <p class="mt-1 text-2xl font-semibold text-highlighted tabular-nums">
            {{ ordersLabel(monthlyOrders) }}
          </p>
        </div>
        <div>
          <USlider
            v-model="monthlyOrders"
            :min="ORDER_SLIDER.min"
            :max="ORDER_SLIDER.max"
            :step="ORDER_SLIDER.step"
            aria-label="Orders a month"
          />
          <p class="mt-3 text-sm text-toned">
            We'd pick <span class="font-semibold text-primary">{{ pricing.best.name }}</span> for your shop.
          </p>
        </div>
      </div>

      <div
        class="
          mt-8 grid gap-4
          md:grid-cols-3
        "
      >
        <div
          v-for="fit in pricing.plans"
          :key="fit.plan.name"
          class="
            relative flex flex-col overflow-hidden rounded-3xl p-6
            transition-colors duration-300
          "
          :class="fit.isBest ? 'bg-primary-950 text-white' : `
            bg-primary-50 text-default
            dark:bg-primary-950/30
          `"
        >
          <InspiraBorderBeam
            v-if="fit.isBest"
            :size="320"
            :duration="5"
            :border-width="3"
            color-from="var(--ui-color-primary-400)"
            color-to="#ffffff"
          />
          <div class="flex items-start justify-between gap-3">
            <div>
              <p
                class="text-lg font-semibold"
                :class="fit.isBest ? 'text-white' : 'text-highlighted'"
              >
                {{ fit.plan.name }}
              </p>
              <p
                class="mt-1 text-sm"
                :class="fit.isBest ? 'text-primary-200' : 'text-toned'"
              >
                {{ fit.plan.note }}
              </p>
            </div>
            <UBadge
              v-if="fit.isBest"
              label="Best for you"
            />
          </div>

          <p
            class="mt-6 text-5xl font-semibold tracking-tight"
            :class="fit.isBest ? 'text-white' : 'text-highlighted'"
          >
            $<InspiraNumberTicker
              :key="`${fit.plan.name}-${period}`"
              :decimal-places="0"
              :value="priceFor(fit.plan, period).perMonth"
              :duration="500"
              :class="fit.isBest ? 'text-white!' : 'text-highlighted!'"
            /><span class="text-base font-normal opacity-70"> / month</span>
          </p>
          <p
            class="mt-1 text-sm"
            :class="fit.isBest ? 'text-primary-200' : 'text-toned'"
          >
            {{ priceFor(fit.plan, period).note }}
          </p>

          <div class="mt-6">
            <UButton
              :to="primaryCta.to"
              :label="primaryCta.label"
              :color="fit.isBest ? 'primary' : 'neutral'"
              :variant="fit.isBest ? 'solid' : 'outline'"
              size="lg"
              block
            />
          </div>

          <dl
            class="mt-6 space-y-3 border-t pt-5 text-sm"
            :class="fit.isBest ? 'border-white/15' : `
              border-primary-100
              dark:border-primary-900
            `"
          >
            <div>
              <div class="flex items-center justify-between">
                <dt :class="fit.isBest ? 'text-primary-200' : 'text-toned'">
                  Orders a month
                </dt>
                <dd class="font-medium">
                  {{ fit.limitLabel }}
                </dd>
              </div>
              <div
                class="mt-2 h-1.5 overflow-hidden rounded-full"
                :class="fit.isBest ? 'bg-white/15' : `
                  bg-primary-100
                  dark:bg-primary-900
                `"
              >
                <div
                  class="h-full rounded-full transition-[width] duration-300"
                  :class="fit.isBest ? 'bg-primary-300' : 'bg-primary'"
                  :style="{ width: `${fit.usedPercent}%` }"
                />
              </div>
              <p
                class="mt-1.5 text-xs"
                :class="fit.isBest ? 'text-primary-200' : 'text-toned'"
              >
                {{ fit.usageNote }}
              </p>
            </div>
            <div class="flex items-center justify-between">
              <dt :class="fit.isBest ? 'text-primary-200' : 'text-toned'">
                Sales channels
              </dt>
              <dd class="flex items-center gap-1.5">
                <UIcon
                  v-for="channel in channels.slice(0, fit.plan.channelCount)"
                  :key="channel.name"
                  :name="channel.icon"
                  class="size-4"
                  :title="channel.name"
                />
              </dd>
            </div>
            <div class="flex items-center justify-between">
              <dt :class="fit.isBest ? 'text-primary-200' : 'text-toned'">
                Team seats
              </dt>
              <dd class="font-medium">
                {{ fit.plan.seats }}
              </dd>
            </div>
          </dl>

          <ul class="mt-5 space-y-2.5 text-sm">
            <li
              v-for="item in fit.plan.extras"
              :key="item"
              class="flex items-center gap-2"
            >
              <UIcon
                name="hugeicons:tick-02"
                class="size-4 shrink-0"
                :class="fit.isBest ? 'text-primary-300' : 'text-primary'"
              />
              {{ item }}
            </li>
          </ul>
        </div>
      </div>

      <ul
        class="
          mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-toned
        "
      >
        <li
          v-for="item in planIncludes"
          :key="item"
          class="flex items-center gap-2"
        >
          <UIcon
            name="hugeicons:tick-02"
            class="size-4 text-primary"
          />
          {{ item }}
        </li>
      </ul>
    </section>

    <section
      class="
        mx-auto max-w-6xl px-4 pb-20
        sm:px-8
      "
    >
      <div
        class="
          relative overflow-hidden rounded-3xl bg-primary-50 px-6 py-20
          text-center
          dark:bg-primary-950/50
        "
      >
        <div
          class="
            pointer-events-none absolute -top-32 -left-20 size-104 rounded-full
            bg-primary-100 blur-3xl
            dark:bg-primary-900/30
          "
        />
        <div
          class="
            pointer-events-none absolute -right-20 -bottom-32 size-104
            rounded-full bg-primary-200/70 blur-3xl
            dark:bg-primary-800/30
          "
        />
        <InspiraRipple
          :base-circle-size="220"
          :space-between-circle="110"
          :number-of-circles="4"
          :base-circle-opacity="0.45"
          :circle-opacity-downgrade-ratio="0.1"
          circle-class="border-primary/20"
        />
        <div class="relative">
          <h2
            class="
              mx-auto max-w-2xl text-3xl/tight font-semibold text-highlighted
              sm:text-5xl/tight
            "
          >
            Run your shop from anywhere, with your whole team
          </h2>
          <p class="mx-auto mt-4 max-w-lg text-muted">
            Invite the people who pack, ship and answer customers. Everyone sees the same orders in real time.
          </p>
          <div
            class="
              mt-8 flex flex-col gap-3
              sm:flex-row sm:items-center sm:justify-center
            "
          >
            <InspiraShimmerButton
              :to="primaryCta.to"
              background="var(--ui-primary)"
              shimmer-color="#ffffff"
              shimmer-size="2px"
              shimmer-duration="2.4s"
              class="
                h-12 w-full px-7 text-base font-medium text-white
                sm:w-auto sm:min-w-44
                dark:text-white
              "
            >
              <span
                class="
                  pointer-events-none absolute inset-y-0 -left-1/2 w-1/3
                  -skew-x-12 animate-sheen bg-white/30
                  motion-reduce:animate-none
                "
              />
              {{ primaryCta.label }}
            </InspiraShimmerButton>
            <div class="sm:min-w-44">
              <UButton
                to="/#contact"
                label="Book a demo"
                color="neutral"
                variant="outline"
                size="xl"
                block
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <footer
      id="contact"
      class="bg-neutral-950 text-neutral-400"
    >
      <div
        class="
          mx-auto grid max-w-6xl gap-10 px-4 py-14
          sm:px-8
          md:grid-cols-[1.4fr_1fr_1fr_1fr]
        "
      >
        <div>
          <div class="flex items-center gap-2">
            <img
              src="/logo.svg"
              alt=""
              class="size-8"
            >
            <span class="text-xl font-semibold tracking-tight text-white">{{ product.name }}</span>
          </div>
          <p class="mt-4 max-w-xs text-sm">
            {{ product.tagline }}
          </p>
          <div class="mt-5 flex gap-3">
            <NuxtLink
              v-for="social in socialLinks"
              :key="social.label"
              :to="social.to"
              class="
                flex size-9 items-center justify-center rounded-full border
                border-white/15 text-white
                hover:bg-white/10
              "
              :aria-label="social.label"
            >
              <UIcon
                :name="social.icon"
                class="size-4"
              />
            </NuxtLink>
          </div>
          <div class="mt-5 flex gap-2">
            <NuxtLink
              v-for="store in appStores"
              :key="store.label"
              to="/#contact"
              class="
                flex items-center gap-2 rounded-lg border border-white/15 px-3
                py-1.5 text-white
              "
            >
              <UIcon
                :name="store.icon"
                class="size-4"
              />
              <span class="text-xs/tight"><span
                class="block text-[10px] opacity-60"
              >{{ store.caption }}</span>{{ store.label }}</span>
            </NuxtLink>
          </div>
        </div>
        <div
          v-for="column in footerColumns"
          :key="column.title"
        >
          <p class="font-medium text-white">
            {{ column.title }}
          </p>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li
              v-for="link in column.links"
              :key="link.label"
            >
              <NuxtLink
                :to="link.to"
                class="hover:text-white"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
      <div class="border-t border-white/10">
        <div
          class="
            mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm
            sm:flex-row sm:items-center sm:justify-between sm:px-8
          "
        >
          <p>© {{ currentYear }} {{ product.name }}. All rights reserved.</p>
          <div class="flex gap-6">
            <NuxtLink
              v-for="label in ['Privacy', 'Security', 'Terms']"
              :key="label"
              to="/#contact"
              class="hover:text-white"
            >
              {{ label }}
            </NuxtLink>
          </div>
          <p class="flex items-center gap-1.5">
            <UIcon
              name="hugeicons:globe-02"
              class="size-4"
            />
            English
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script lang="ts" setup>
import { smoothAreaPath } from '~/lib/showcase/chart'
import { dailySales, orders, shop } from '~/lib/showcase/dashboard'
import { appStores, brandEvents, channels, featureRows, features, footerColumns, lowStock, phoneStats, phoneTabs, product, repeatCustomers, siteNav, socialLinks, topCustomers } from '~/lib/showcase/landing'
import type { FeatureTone } from '~/lib/showcase/landing'
import { ORDER_SLIDER, fitPlans, ordersLabel, planIncludes, priceFor } from '~/lib/showcase/pricing'
import type { BillingPeriod } from '~/lib/showcase/pricing'

const { isSignedIn: isSessionSignedIn } = storeToRefs(useAuthStore())
const isHydrated = ref(!useNuxtApp().isHydrating)
const isSignedIn = computed(() => isHydrated.value && isSessionSignedIn.value)
const currentYear = new Date().getFullYear()

const primaryCta = computed(() => isSignedIn.value
  ? { label: 'Open dashboard', to: '/app/dashboard' }
  : { label: 'Start free trial', to: '/auth/sign-up' })

const period = ref<BillingPeriod>('monthly')
const periodTabs = [
  { label: 'Monthly', value: 'monthly' },
  { label: 'Yearly', value: 'yearly' }
]
const monthlyOrders = ref<number>(ORDER_SLIDER.initial)
const pricing = computed(() => fitPlans(monthlyOrders.value))

const payoutCard = ref<HTMLElement[]>()
const payoutFrom = ref<HTMLElement[]>()
const payoutTo = ref<HTMLElement[]>()

const latestOrders = orders.slice(0, 3)
const innerOrbit = channels.slice(0, 3)
const outerOrbit = channels.slice(3)
const phoneChart = smoothAreaPath(dailySales.map(day => day.revenue), { width: 310, height: 88, inset: 8 })

const avatarTones = ['bg-primary', 'bg-primary-950', 'bg-primary-400', 'bg-primary-700']

const heroCursors = [
  { name: 'Maya', position: 'top-40 left-2 lg:-left-16', text: 'text-primary', bg: 'bg-primary' },
  { name: 'Devon', position: 'top-28 right-2 lg:-right-12', text: 'text-primary-950 dark:text-primary-200', bg: 'bg-primary-950' },
  { name: 'Kristin', position: 'top-[26rem] right-10 lg:right-24', text: 'text-primary-400', bg: 'bg-primary-400' }
]

const featureTones: Record<FeatureTone, { card: string, title: string, body: string, link: string, glow: string }> = {
  light: {
    card: 'bg-primary-50 text-default dark:bg-primary-950/40',
    title: 'text-highlighted',
    body: 'text-toned',
    link: 'text-primary',
    glow: 'color-mix(in oklab, var(--ui-primary) 14%, transparent)'
  },
  mid: {
    card: 'bg-primary-600 text-white dark:bg-primary-600',
    title: 'text-white',
    body: 'text-primary-50',
    link: 'text-white',
    glow: 'rgb(255 255 255 / 0.16)'
  },
  deep: {
    card: 'bg-primary-950 text-white dark:bg-primary-950 dark:ring-1 dark:ring-white/10',
    title: 'text-white',
    body: 'text-primary-100',
    link: 'text-primary-300',
    glow: 'color-mix(in oklab, var(--ui-primary) 35%, transparent)'
  }
}

onMounted(() => {
  isHydrated.value = true
})

function initialsOf(name: string) {
  return name.split(' ').map(word => word[0]).join('')
}
</script>
