import { request, requestFile } from '@/lib/api-client'
import type { DataResponse, company } from '@/shared/types'

export const companyApi = {
  getAll: () =>
    request<never, DataResponse<company[]>>({
      endpoint: '/company',
      options: { method: 'GET' },
    }),

  getById: (id: number) =>
    request<never, DataResponse<company>>({
      endpoint: `/company/${id}`,
      options: { method: 'GET' },
    }),

  getLogo: (id: number) => requestFile(`/company/${id}/logo`),
}
