import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { type AppNotification, useNotificationsStore } from '../../app/stores/notifications'

function notification(id: number, isUnread: boolean): AppNotification {
  return { id, title: `Notification ${id}`, description: '', time: 'now', icon: 'hugeicons:package', isUnread }
}

beforeEach(() => {
  setActivePinia(createPinia())
})

describe('useNotificationsStore', () => {
  it('counts only unread notifications', () => {
    const store = useNotificationsStore()
    store.items = [notification(1, true), notification(2, false), notification(3, true)]

    expect(store.unreadCount).toBe(2)
  })

  it('marks every notification read and keeps them all', () => {
    const store = useNotificationsStore()
    store.items = [notification(1, true), notification(2, false), notification(3, true)]

    store.markAllRead()

    expect(store.unreadCount).toBe(0)
    expect(store.items.map(n => n.id)).toEqual([1, 2, 3])
  })
})
