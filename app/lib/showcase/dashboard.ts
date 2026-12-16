import { count, usd } from './format'
import { plans } from './pricing'

export type ChannelName = 'Instagram' | 'Etsy' | 'Stripe' | 'TikTok' | 'Shopify' | 'Amazon'

export type OrderStatus = 'Paid' | 'Unfulfilled' | 'Shipped' | 'Refunded'

export type StatusColor = 'success' | 'warning' | 'neutral' | 'error'

export type Order = {
  id: string
  customer: string
  items: string
  total: number
  status: OrderStatus
  placed: string
  channel: ChannelName
}

export type KpiName = 'revenue' | 'orders' | 'averageOrder' | 'visitors'

export type Kpi = {
  label: string
  prefix: '$' | ''
  value: number
  decimalPlaces: number
  changePercent: number
  trend: readonly number[]
}

export type DailyMetric = 'revenue' | 'orders'

export type DaySales = { label: string, day: number, revenue: number, orders: number }

export type ActivityKind = 'order' | 'payout' | 'review' | 'customer' | 'stock'

export type ActivityEvent = { kind: ActivityKind, name: string, description: string, time: string }

export type Task = { icon: string, title: string, detail: string, action: string }

export const channelIcons: Record<ChannelName, string> = {
  Instagram: 'simple-icons:instagram',
  Etsy: 'simple-icons:etsy',
  Stripe: 'simple-icons:stripe',
  TikTok: 'simple-icons:tiktok',
  Shopify: 'simple-icons:shopify',
  Amazon: 'simple-icons:amazon'
}

export const shop = {
  name: 'Northwind Goods',
  domain: 'northwind.shop',
  period: 'Dec 1 – Dec 11',
  previousMonth: 'Nov',
  newOrders: 46,
  toPack: 12
}

export const kpis: Record<KpiName, Kpi> = {
  revenue: { label: 'Revenue', prefix: '$', value: 48210, decimalPlaces: 0, changePercent: 12.4, trend: [31, 34, 33, 38, 36, 41, 44, 43, 47, 48] },
  orders: { label: 'Orders', prefix: '', value: 1224, decimalPlaces: 0, changePercent: 6.4, trend: [92, 98, 96, 104, 101, 110, 112, 118, 116, 122] },
  averageOrder: { label: 'Average order', prefix: '$', value: 39.39, decimalPlaces: 2, changePercent: 5.6, trend: [36, 37, 36, 38, 37, 38, 39, 38, 39, 39] },
  visitors: { label: 'Store visitors', prefix: '', value: 6225, decimalPlaces: 0, changePercent: -3.1, trend: [70, 68, 66, 69, 64, 63, 65, 61, 62, 60] }
}

export const planUsage = { name: `${plans.Growth.name} plan`, ordersUsed: kpis.orders.value, orderLimit: plans.Growth.orderLimit }

export const monthlyGoal = { earned: kpis.revenue.value, target: 67000, paceNote: 'On pace to reach it by Dec 27.' }

export const payout = { amount: 1920, arrives: 'Mon, Dec 14' }

export const dailySales: readonly DaySales[] = [
  { label: 'Nov 29', day: 29, revenue: 1480, orders: 38 },
  { label: 'Nov 30', day: 30, revenue: 1920, orders: 49 },
  { label: 'Dec 1', day: 1, revenue: 1710, orders: 43 },
  { label: 'Dec 2', day: 2, revenue: 1390, orders: 35 },
  { label: 'Dec 3', day: 3, revenue: 1660, orders: 42 },
  { label: 'Dec 4', day: 4, revenue: 2140, orders: 54 },
  { label: 'Dec 5', day: 5, revenue: 2480, orders: 63 },
  { label: 'Dec 6', day: 6, revenue: 2950, orders: 75 },
  { label: 'Dec 7', day: 7, revenue: 2310, orders: 59 },
  { label: 'Dec 8', day: 8, revenue: 1820, orders: 46 },
  { label: 'Dec 9', day: 9, revenue: 1990, orders: 51 },
  { label: 'Dec 10', day: 10, revenue: 2260, orders: 57 },
  { label: 'Dec 11', day: 11, revenue: 1640, orders: 42 }
]

export const dailyMetrics: Record<DailyMetric, { label: string, title: string, format: (value: number) => string }> = {
  revenue: { label: 'Revenue', title: 'Revenue by day', format: value => usd(value) },
  orders: { label: 'Orders', title: 'Orders by day', format: value => `${count(value)} orders` }
}

const janesOrder: Order = { id: '#2048', customer: 'Jane Cooper', items: 'Linen apron, 2 mugs', total: 86, status: 'Unfulfilled', placed: 'Today, 9:42', channel: 'Instagram' }
const devonsOrder: Order = { id: '#2047', customer: 'Devon Lane', items: 'Oak cutting board', total: 54, status: 'Unfulfilled', placed: 'Today, 8:15', channel: 'Etsy' }

export const latestOrder = janesOrder

export const orders: Order[] = [
  janesOrder,
  devonsOrder,
  { id: '#2046', customer: 'Acme Studio', items: '12 ceramic mugs', total: 312, status: 'Paid', placed: 'Yesterday', channel: 'Stripe' },
  { id: '#2045', customer: 'Leslie Alexander', items: 'Tea towel set', total: 28.5, status: 'Refunded', placed: 'Yesterday', channel: 'TikTok' },
  { id: '#2044', customer: 'Kristin Watson', items: 'Stoneware bowl, spoon', total: 47, status: 'Shipped', placed: 'Dec 9', channel: 'Shopify' }
]

export const orderStatusColor: Record<OrderStatus, StatusColor> = {
  Paid: 'success',
  Unfulfilled: 'warning',
  Shipped: 'neutral',
  Refunded: 'error'
}

export const lowStock = [
  { name: 'Oak cutting board', left: 4, note: 'Runs out in about 3 days', stockPercent: 12 },
  { name: 'Linen apron', left: 18, note: 'About 2 weeks left', stockPercent: 48 },
  { name: 'Stoneware mug', left: 42, note: 'Plenty for this month', stockPercent: 86 }
] as const

const [scarcestItem] = lowStock

export const tasks: readonly Task[] = [
  { icon: 'hugeicons:package', title: `${orders.filter(order => order.status === 'Unfulfilled').length} orders to ship`, detail: 'Oldest placed today at 8:15', action: 'Ship orders' },
  { icon: 'hugeicons:tag-01', title: `${scarcestItem.name} is low`, detail: `${scarcestItem.left} left, ${scarcestItem.note.toLowerCase()}`, action: 'Restock' },
  { icon: 'hugeicons:message-01', title: '1 refund request', detail: 'Leslie Alexander, tea towel set', action: 'Review' }
]

function orderSummary(order: Order): string {
  return `${order.customer} · ${order.items.toLowerCase()} · ${usd(order.total, 2)}`
}

const newOrderEvent: ActivityEvent = { kind: 'order', name: `New order ${janesOrder.id}`, description: orderSummary(janesOrder), time: 'just now' }

export const latestEvent = newOrderEvent

export const activityEvents: readonly ActivityEvent[] = [
  newOrderEvent,
  { kind: 'payout', name: 'Payout sent', description: `${usd(payout.amount, 2)} to your bank account`, time: '2m ago' },
  { kind: 'review', name: 'New 5-star review', description: '“The mug keeps coffee hot for ages.”', time: '12m ago' },
  { kind: 'customer', name: 'New customer', description: 'Cody Fisher signed up from Instagram', time: '20m ago' },
  { kind: 'stock', name: 'Low stock', description: `${scarcestItem.name} · ${scarcestItem.left} left`, time: '34m ago' },
  { kind: 'order', name: `New order ${devonsOrder.id}`, description: orderSummary(devonsOrder), time: '1h ago' }
]

export const activityIcons: Record<ActivityKind, string> = {
  order: 'hugeicons:shopping-bag-02',
  payout: 'hugeicons:credit-card',
  review: 'hugeicons:star',
  customer: 'hugeicons:user-add-01',
  stock: 'hugeicons:package'
}

export const liveEventColors: Record<ActivityKind, string> = {
  order: 'var(--ui-primary)',
  payout: 'var(--ui-success)',
  review: 'var(--ui-warning)',
  customer: 'var(--ui-info)',
  stock: 'var(--ui-error)'
}

export function activityFeed(colors: Record<ActivityKind, string>) {
  return activityEvents.map(({ kind, ...event }) => ({ ...event, icon: activityIcons[kind], color: colors[kind] }))
}

export const GREETINGS = ['Good morning', 'Good afternoon', 'Good evening'] as const

export function greetingFor(hour: number): (typeof GREETINGS)[number] {
  const [morning, afternoon, evening] = GREETINGS
  if (hour < 12) return morning
  if (hour < 18) return afternoon
  return evening
}
