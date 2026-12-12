import type { ActivityEvent } from './dashboard'

export type FeatureTone = 'light' | 'mid' | 'deep'

export type LinkItem = { label: string, to: string }

export type Channel = { name: string, icon: string }

export type Feature = { tone: FeatureTone, title: string, description: string, to: string }

export type FeatureRow = {
  id: string
  title: string
  body: string
  openItem: string
  items: { label: string, icon: string, content: string, value: string }[]
}

export const product = { name: 'Stockroom', tagline: 'The calm dashboard for small online shops.', shopCount: '2,400 small shops' }

export const siteNav: readonly LinkItem[] = [
  { label: 'Home', to: '/#home' },
  { label: 'Features', to: '/#features' },
  { label: 'Pricing', to: '/#pricing' },
  { label: 'Customers', to: '/#customers' },
  { label: 'Contact', to: '/#contact' }
]

export const repeatCustomers = ['JC', 'DL', 'KW', 'LA'] as const

export const channels: readonly Channel[] = [
  { name: 'Instagram', icon: 'simple-icons:instagram' },
  { name: 'Etsy', icon: 'simple-icons:etsy' },
  { name: 'Stripe', icon: 'simple-icons:stripe' },
  { name: 'TikTok', icon: 'simple-icons:tiktok' },
  { name: 'Shopify', icon: 'simple-icons:shopify' },
  { name: 'Amazon', icon: 'simple-icons:amazon' }
]

export const features: readonly Feature[] = [
  { tone: 'light', title: 'Orders in one place', description: 'Every order from your store, Instagram and markets lands in one list, ready to pack.', to: '/#orders' },
  { tone: 'mid', title: 'Stock that warns you', description: 'Get told before a best seller runs out, with how many days of stock are left.', to: '/#channels' },
  { tone: 'deep', title: 'Payouts you can follow', description: 'See what you earned, what is on its way to your bank and when it arrives.', to: '/#pricing' }
]

export const lowStock = [
  { name: 'Oak cutting board', left: 4, note: 'Runs out in about 3 days', stockPercent: 12 },
  { name: 'Linen apron', left: 18, note: 'About 2 weeks left', stockPercent: 48 },
  { name: 'Stoneware mug', left: 42, note: 'Plenty for this month', stockPercent: 86 }
] as const

export const featureRows: readonly FeatureRow[] = [
  {
    id: 'orders',
    title: 'See every order the moment it lands',
    body: 'New orders, payments and reviews arrive in one live feed, so nothing waits in an inbox.',
    openItem: 'reminders',
    items: [
      { value: 'feed', label: 'A live order feed', icon: 'hugeicons:flash', content: 'Orders from every channel show up in seconds, with what to pack and where to ship.' },
      { value: 'reminders', label: 'Smart reminders', icon: 'hugeicons:notification-03', content: 'Unpaid and late orders come back to you before the customer has to ask.' },
      { value: 'slips', label: 'Packing slips in one click', icon: 'hugeicons:printer', content: 'Print slips and labels for the whole day at once.' }
    ]
  },
  {
    id: 'customers',
    title: 'Know your best customers by name',
    body: 'Stockroom ranks customers by what they spend and how often they come back.',
    openItem: 'repeat',
    items: [
      { value: 'repeat', label: 'Repeat customer list', icon: 'hugeicons:user-group', content: 'See who buys again, what they buy, and when they last ordered.' },
      { value: 'notes', label: 'Notes on every customer', icon: 'hugeicons:note-edit', content: 'Keep sizes, gift notes and preferences next to their orders.' },
      { value: 'discounts', label: 'Thank-you discounts', icon: 'hugeicons:discount-01', content: 'Send a code to your top 20 customers in two clicks.' }
    ]
  },
  {
    id: 'channels',
    title: 'Sell everywhere, run it from one place',
    body: 'Connect the channels you already sell on. Stock and orders stay in step across all of them.',
    openItem: 'payments',
    items: [
      { value: 'sync', label: 'Channels in sync', icon: 'hugeicons:link-01', content: 'Sell a mug on Instagram and its stock drops on your store at once.' },
      { value: 'payments', label: 'Safe payments', icon: 'hugeicons:security-check', content: 'Card payments go through Stripe, with fraud checks on every order.' },
      { value: 'help', label: 'Help when you need it', icon: 'hugeicons:customer-support', content: 'Real people answer in chat every day of the week.' }
    ]
  }
]

export const brandEvents: readonly ActivityEvent[] = [
  { name: 'New order #2049', description: 'Jane Cooper · linen apron, 2 mugs · $86.00', time: 'just now', icon: 'hugeicons:shopping-bag-02', color: 'var(--ui-primary)' },
  { name: 'Payout sent', description: '$1,920.00 to your bank account', time: '2m ago', icon: 'hugeicons:credit-card', color: 'var(--ui-color-primary-950)' },
  { name: 'New 5-star review', description: '“The mug keeps coffee hot for ages.”', time: '12m ago', icon: 'hugeicons:star', color: 'var(--ui-color-primary-400)' },
  { name: 'New customer', description: 'Devon Lane signed up from Instagram', time: '20m ago', icon: 'hugeicons:user-add-01', color: 'var(--ui-color-primary-700)' },
  { name: 'Stock running low', description: 'Oak cutting board · 4 left', time: '34m ago', icon: 'hugeicons:package', color: 'var(--ui-color-primary-950)' },
  { name: 'New order #2048', description: 'Kristin Watson · stoneware bowl · $37.00', time: '41m ago', icon: 'hugeicons:shopping-bag-02', color: 'var(--ui-primary)' }
]

export const topCustomers = [
  { name: 'Jane Cooper', detail: '14 orders', amount: 1240 },
  { name: 'Devon Lane', detail: '9 orders', amount: 860 },
  { name: 'Kristin Watson', detail: '7 orders', amount: 612 },
  { name: 'Leslie Alexander', detail: '6 orders', amount: 498 }
] as const

export const phoneStats = [
  { label: 'Orders', value: '1,224', icon: 'hugeicons:shopping-bag-02' },
  { label: 'To pack', value: '12', icon: 'hugeicons:package' }
] as const

export const phoneTabs = [
  { label: 'Home', icon: 'hugeicons:home-03', isActive: true },
  { label: 'Orders', icon: 'hugeicons:shopping-bag-02', isActive: false },
  { label: 'Products', icon: 'hugeicons:tag-01', isActive: false },
  { label: 'Stats', icon: 'hugeicons:chart-01', isActive: false }
] as const

export const footerColumns: readonly { title: string, links: readonly LinkItem[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', to: '/#features' },
      { label: 'Pricing', to: '/#pricing' },
      { label: 'Customers', to: '/#customers' },
      { label: 'Changelog', to: '/#home' }
    ]
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/#home' },
      { label: 'Blog', to: '/#home' },
      { label: 'Careers', to: '/#home' },
      { label: 'Contact', to: '/#contact' }
    ]
  },
  {
    title: 'Support',
    links: [
      { label: 'Help center', to: '/#contact' },
      { label: 'Privacy', to: '/#contact' },
      { label: 'Terms', to: '/#contact' },
      { label: 'Status', to: '/#contact' }
    ]
  }
]

export const socialLinks: readonly { label: string, icon: string, to: string }[] = [
  { label: 'X', icon: 'hugeicons:new-twitter', to: '/#contact' },
  { label: 'LinkedIn', icon: 'hugeicons:linkedin-01', to: '/#contact' },
  { label: 'Instagram', icon: 'hugeicons:instagram', to: '/#contact' },
  { label: 'Facebook', icon: 'hugeicons:facebook-01', to: '/#contact' }
]

export const appStores = [
  { icon: 'simple-icons:apple', caption: 'Download on the', label: 'App Store' },
  { icon: 'simple-icons:googleplay', caption: 'Get it on', label: 'Google Play' }
] as const
