import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export type AppNotification = {
  id: number
  title: string
  description: string
  time: string
  icon: string
  isUnread: boolean
}

function sampleNotifications(): AppNotification[] {
  return [
    {
      id: 1,
      title: 'New order received',
      description: 'Order #1024 from Jane Cooper',
      time: '2m ago',
      icon: 'hugeicons:package',
      isUnread: true
    },
    {
      id: 2,
      title: 'Payment successful',
      description: '$240.00 from Acme Inc.',
      time: '1h ago',
      icon: 'hugeicons:credit-card',
      isUnread: true
    },
    {
      id: 3,
      title: 'Weekly report ready',
      description: 'Your analytics report is available',
      time: 'Yesterday',
      icon: 'hugeicons:chart-01',
      isUnread: false
    }
  ]
}

export const useNotificationsStore = defineStore('notifications', () => {
  const items = ref(sampleNotifications())

  const unreadCount = computed(() => items.value.filter(n => n.isUnread).length)

  function markAllRead() {
    items.value = items.value.map(n => ({ ...n, isUnread: false }))
  }

  return { items, unreadCount, markAllRead }
})
