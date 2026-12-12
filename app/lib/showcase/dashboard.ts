export type OrderStatus = 'Paid' | 'Unfulfilled' | 'Shipped' | 'Refunded'

export type StatusColor = 'success' | 'warning' | 'neutral' | 'error'

export type Order = {
  id: string
  customer: string
  items: string
  total: string
  status: OrderStatus
  placed: string
}

export type Kpi = {
  label: string
  prefix: '$' | ''
  value: number
  decimalPlaces: number
  delta: string
  isUp: boolean
  trend: readonly number[]
}

export type DailyMetric = 'revenue' | 'orders'

export type DaySales = { label: string, day: number, revenue: number, orders: number }

export type ActivityEvent = { name: string, description: string, time: string, icon: string, color: string }

export type Task = { icon: string, title: string, detail: string, action: string }

export const shop = { name: 'Northwind Goods', domain: 'northwind.shop', period: 'Dec 1 – Dec 11', previousMonth: 'Nov' }

export const planUsage = { name: 'Growth plan', ordersUsed: 1224, orderLimit: 2000 }

export const monthlyGoal = { earned: 48210, target: 67000, paceNote: 'On pace to reach it by Dec 27.' }

export const kpis: readonly Kpi[] = [
  { label: 'Revenue', prefix: '$', value: 48210, decimalPlaces: 0, delta: '+12.4%', isUp: true, trend: [31, 34, 33, 38, 36, 41, 44, 43, 47, 48] },
  { label: 'Orders', prefix: '', value: 1224, decimalPlaces: 0, delta: '+6.4%', isUp: true, trend: [92, 98, 96, 104, 101, 110, 112, 118, 116, 122] },
  { label: 'Average order', prefix: '$', value: 39.39, decimalPlaces: 2, delta: '+5.6%', isUp: true, trend: [36, 37, 36, 38, 37, 38, 39, 38, 39, 39] },
  { label: 'Store visitors', prefix: '', value: 6225, decimalPlaces: 0, delta: '-3.1%', isUp: false, trend: [70, 68, 66, 69, 64, 63, 65, 61, 62, 60] }
]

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
  revenue: {
    label: 'Revenue',
    title: 'Revenue by day',
    format(value) {
      return `$${value.toLocaleString('en-US')}`
    }
  },
  orders: {
    label: 'Orders',
    title: 'Orders by day',
    format(value) {
      return `${value} orders`
    }
  }
}

export const orders: Order[] = [
  { id: '#2048', customer: 'Jane Cooper', items: 'Linen apron, 2 mugs', total: '$86.00', status: 'Unfulfilled', placed: 'Today, 9:42' },
  { id: '#2047', customer: 'Devon Lane', items: 'Oak cutting board', total: '$54.00', status: 'Unfulfilled', placed: 'Today, 8:15' },
  { id: '#2046', customer: 'Acme Studio', items: '12 ceramic mugs', total: '$312.00', status: 'Paid', placed: 'Yesterday' },
  { id: '#2045', customer: 'Leslie Alexander', items: 'Tea towel set', total: '$28.50', status: 'Refunded', placed: 'Yesterday' },
  { id: '#2044', customer: 'Kristin Watson', items: 'Stoneware bowl, spoon', total: '$47.00', status: 'Shipped', placed: 'Dec 9' }
]

export const orderStatusColor: Record<OrderStatus, StatusColor> = {
  Paid: 'success',
  Unfulfilled: 'warning',
  Shipped: 'neutral',
  Refunded: 'error'
}

export const tasks: readonly Task[] = [
  { icon: 'hugeicons:package', title: '2 orders to ship', detail: 'Oldest placed today at 8:15', action: 'Ship orders' },
  { icon: 'hugeicons:tag-01', title: 'Oak cutting board is low', detail: '3 left, sells 4 a week', action: 'Restock' },
  { icon: 'hugeicons:message-01', title: '1 refund request', detail: 'Leslie Alexander, tea towel set', action: 'Review' }
]

export const liveEvents: readonly ActivityEvent[] = [
  { name: 'New order #2049', description: 'Jane Cooper · linen apron, 2 mugs · $86.00', time: 'just now', icon: 'hugeicons:shopping-bag-02', color: 'var(--ui-primary)' },
  { name: 'Payout sent', description: '$1,920.00 to your bank account', time: '2m ago', icon: 'hugeicons:credit-card', color: 'var(--ui-success)' },
  { name: 'New 5-star review', description: '“The mug keeps coffee hot for ages.”', time: '12m ago', icon: 'hugeicons:star', color: 'var(--ui-warning)' },
  { name: 'New customer', description: 'Devon Lane signed up from Instagram', time: '20m ago', icon: 'hugeicons:user-add-01', color: 'var(--ui-info)' },
  { name: 'Low stock', description: 'Oak cutting board · 4 left', time: '34m ago', icon: 'hugeicons:package', color: 'var(--ui-error)' },
  { name: 'New order #2048', description: 'Kristin Watson · stoneware bowl · $37.00', time: '41m ago', icon: 'hugeicons:shopping-bag-02', color: 'var(--ui-primary)' }
]

export function greetingFor(hour: number): string {
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}
