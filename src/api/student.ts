import { request } from '@/lib/api-client'
import type { DataResponse, GenericResponse, Student, StudentPayload } from '@/shared/types'

export const studentApi = {
  /** the backend answers an empty array when the student has no profile yet, that becomes `null` here */
  getProfile: async () => {
    const res = await request<never, DataResponse<Student> | []>({
      endpoint: '/student/getStudent',
      options: { method: 'GET' },
    })

    return Array.isArray(res) ? null : res.data
  },

  /** first time saving of the profile */
  addProfile: (body: StudentPayload) =>
    request<StudentPayload, GenericResponse>({
      endpoint: '/student/addStudent',
      body,
      options: { method: 'POST' },
    }),

  editProfile: (body: StudentPayload) =>
    request<StudentPayload, GenericResponse & { information: Student }>({
      endpoint: '/student/editStudent',
      body,
      options: { method: 'PUT' },
    }),
}
