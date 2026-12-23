import { request } from '@/lib/api-client'
import type { DataResponse, GenericResponse, notification } from '@/shared/types'

export const notificationApi = {
  getAll: () =>
    request<never, DataResponse<notification[]>>({
      endpoint: '/user/notification',
      options: { method: 'GET' },
    }),

  markAsRead: (id: string) =>
    request<never, DataResponse<notification>>({
      endpoint: `/user/notification/${id}/read`,
      options: { method: 'PATCH' },
    }),

  markAllRead: () =>
    request<never, GenericResponse>({
      endpoint: '/user/notification/markAllRead',
      options: { method: 'PATCH' },
    }),

  remove: (id: string) =>
    request<never, GenericResponse>({
      endpoint: `/user/notification/${id}`,
      options: { method: 'DELETE' },
    }),
}
