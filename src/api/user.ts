import { request } from '@/lib/api-client'
import type { ChangePasswordPayload, GenericResponse } from '@/shared/types'

export const userApi = {
  /** the backend revokes every token of the user after this, so the user has to sign in again */
  changePassword: (body: ChangePasswordPayload) =>
    request<ChangePasswordPayload, GenericResponse>({
      endpoint: '/user/changePassword',
      body,
      options: { method: 'PATCH' },
    }),
}
