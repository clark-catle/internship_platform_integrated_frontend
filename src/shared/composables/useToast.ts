import { ref } from 'vue'

export type ToastType = 'success' | 'error'
export type Toast = { id: number; type: ToastType; message: string }

/**
 * shared by every page and the `ToastContainer` in `App.vue`,
 * so a toast shown before a redirect is still visible on the next page
 */
const toasts = ref<Toast[]>([])
let nextId = 0

const removeToast = (id: number) => (toasts.value = toasts.value.filter((val) => val.id !== id))

/**
 * shows the toast then removes it by itself after 4 seconds
 * @param type
 * @param message
 */
const showToast = (type: ToastType, message: string) => {
  const id = nextId++

  toasts.value.push({ id, type, message })
  setTimeout(() => removeToast(id), 4000)
}

export const useToast = () => {
  return {
    toasts,
    removeToast,
    success: (message: string) => showToast('success', message),
    error: (message: string) => showToast('error', message),
  }
}
