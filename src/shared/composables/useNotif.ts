import { computed, ref } from 'vue'
import type { notification } from '../types'
import { notificationApi } from '@/api/notification'
import { errorMessage } from '@/utils/renderError'
import { useToast } from './useToast'

const toast = useToast()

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
    toast.error(errorMessage(e))
  } finally {
    loading.value = false
  }
}

const markAllRead = async () => {
  try {
    const res = await notificationApi.markAllRead()

    const now = new Date().toISOString()
    notifications.value.forEach((val) => (val.read_at ??= now))
    toast.success(res.message)
  } catch (e) {
    toast.error(errorMessage(e))
  }
}

/**
 * no success toast here, it happens on every click of a notification
 * @param id
 */
const markAsRead = async (id: string) => {
  const notif = notifications.value.find((val) => val.id === id)
  if (!notif || notif.read_at) return

  try {
    const res = await notificationApi.markAsRead(id)

    notif.read_at = res.data.read_at
  } catch (e) {
    toast.error(errorMessage(e))
  }
}

const removeNotification = async (id: string) => {
  try {
    const res = await notificationApi.remove(id)

    notifications.value = notifications.value.filter((val) => val.id !== id)
    toast.success(res.message)
  } catch (e) {
    toast.error(errorMessage(e))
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
