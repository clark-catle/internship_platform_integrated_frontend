import { request } from '@/lib/api-client'
import type { DataResponse, GenericResponse, application, internship } from '@/shared/types'

export const internshipApi = {
  /** all the available internship with its skill and company */
  getAll: () =>
    request<never, DataResponse<internship[]>>({
      endpoint: '/internship',
      options: { method: 'GET' },
    }),

  getById: (id: number) =>
    request<never, DataResponse<internship>>({
      endpoint: `/internship/${id}`,
      options: { method: 'GET' },
    }),

  /** student only, if `resume` is missing the backend uses the resume saved in the student profile */
  apply: (id: number, resume?: File) => {
    const body = new FormData()
    if (resume) body.append('resume', resume)

    return request<FormData, GenericResponse & { application: application }>({
      endpoint: `/student/internship/${id}/apply`,
      body,
      options: { method: 'POST' },
    })
  },
}
