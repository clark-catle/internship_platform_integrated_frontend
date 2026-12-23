import { computed, ref } from 'vue'
import type { notification } from '../types'
import { notificationApi } from '@/api/notification'

/**
 * shared by the topbar, the sidebar badge and the notification page,
 * so marking one as read updates the badge too (same pattern as `useTheme`)
 */
const notifications = ref<notification[]>([])
const loading = ref(false)

const unreadCount = computed(() => notifications.value.filter((val) => !val.read_at).length)

/**
 * fetches the notification of the signed in user, only called once by the topbar
 * when the layout is mounted, the other components just read the shared list
 */
const fetchNotifications = async () => {
  loading.value = true

  try {
    notifications.value = (await notificationApi.getAll()).data
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

const markAllRead = async () => {
  try {
    await notificationApi.markAllRead()

    const now = new Date().toISOString()
    notifications.value.forEach((val) => (val.read_at ??= now))
  } catch (e) {
    console.error(e)
  }
}

const markAsRead = async (id: string) => {
  const notif = notifications.value.find((val) => val.id === id)
  if (!notif || notif.read_at) return

  try {
    const res = await notificationApi.markAsRead(id)

    notif.read_at = res.data.read_at
  } catch (e) {
    console.error(e)
  }
}

const removeNotification = async (id: string) => {
  try {
    await notificationApi.remove(id)

    notifications.value = notifications.value.filter((val) => val.id !== id)
  } catch (e) {
    console.error(e)
  }
}

export const useNotif = () => {
  return {
    notifications,
    unreadCount,
    loading,
    fetchNotifications,
    markAllRead,
    markAsRead,
    removeNotification,
  }
}
