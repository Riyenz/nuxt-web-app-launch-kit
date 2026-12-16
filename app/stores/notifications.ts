import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { activityEvents, activityIcons } from '~/lib/showcase/dashboard'

export type AppNotification = {
  id: number
  title: string
  description: string
  time: string
  icon: string
  isUnread: boolean
}

function sampleNotifications(): AppNotification[] {
  return activityEvents.slice(0, 3).map((event, index) => ({
    id: index + 1,
    title: event.name,
    description: event.description,
    time: event.time,
    icon: activityIcons[event.kind],
    isUnread: index < 2
  }))
}

export const useNotificationsStore = defineStore('notifications', () => {
  const items = ref(sampleNotifications())

  const unreadCount = computed(() => items.value.filter(n => n.isUnread).length)

  function markAllRead() {
    items.value = items.value.map(n => ({ ...n, isUnread: false }))
  }

  return { items, unreadCount, markAllRead }
})
