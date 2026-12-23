import { request, requestFile } from '@/lib/api-client'
import type { DataResponse, application } from '@/shared/types'

export const applicationApi = {
  /** for a student, only its own application with the internship and company */
  getAll: () =>
    request<never, DataResponse<application[]>>({
      endpoint: '/application',
      options: { method: 'GET' },
    }),

  getById: (id: number) =>
    request<never, DataResponse<application>>({
      endpoint: `/application/${id}`,
      options: { method: 'GET' },
    }),

  getResume: (id: number) => requestFile(`/application/${id}/resume`),
}
