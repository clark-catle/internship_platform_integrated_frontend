import { request } from '@/lib/api-client'
import type { Course, DataResponse, skill } from '@/shared/types'

/** the choices for the course and skill pickers */
export const referenceApi = {
  getCourses: () =>
    request<never, DataResponse<Course[]>>({
      endpoint: '/course',
      options: { method: 'GET' },
    }),

  getSkills: () =>
    request<never, DataResponse<skill[]>>({
      endpoint: '/skill',
      options: { method: 'GET' },
    }),
}
