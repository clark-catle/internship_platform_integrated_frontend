import { useCollapseSidebar } from '../stores/useCollapseSidebar'
import type { userRole } from '../types'
import { useNotif } from './useNotif'
import { useToast } from './useToast'
import { auth } from '@/api/authentication'
import { useRouter } from 'vue-router'

export const useLogout = () => {
  const router = useRouter()
  const toast = useToast()
  const { collapsed, toggleCollapsed, currentUrlName } = useCollapseSidebar()

  const { unreadCount } = useNotif()

  /**
   * the session is cleared even when the request fails (e.g. the token
   * was already revoked), so the user is never stuck being signed in
   */
  const logout = async () => {
    try {
      const res = await auth.logout()

      toast.success(res.message)
    } catch (e) {
      console.error(e)
    } finally {
      localStorage.removeItem('token')
      localStorage.removeItem('user')

      await router.replace({ name: 'landingPage' })
    }
  }

  return {
    collapsed,
    toggleCollapsed,
    currentUrlName,
    unreadCount,
    logout,
  }
}
