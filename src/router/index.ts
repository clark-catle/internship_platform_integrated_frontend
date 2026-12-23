import LandingPage from '@/modules/landing/views/LandingPage.vue'
import { createRouter, createWebHistory } from 'vue-router'
import type { User, userRole } from '@/shared/types'

declare module 'vue-router' {
  interface RouteMeta {
    /** only a signed in user with this role can open it, the child routes inherit it */
    role?: userRole
    /** a signed in user is sent to its own dashboard instead, e.g. login and register */
    guestOnly?: boolean
  }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'landingPage',
      component: LandingPage,
    },
    {
      path: '/login',
      name: 'loginPage',
      component: () => import('@/modules/auth/views/LoginPage.vue'),
      meta: { guestOnly: true },
    },
    {
      path: '/register',
      name: 'registerPage',
      component: () => import('@/modules/auth/views/RegistrationPage.vue'),
      meta: { guestOnly: true },
    },
    {
      path: '/student',
      component: () => import('@/layouts/NavbarBaseLayout.vue'),
      redirect: { name: 'studentDashboard' },
      meta: { role: 'student' },
      children: [
        {
          path: 'dashboard',
          name: 'studentDashboard',
          component: () => import('@/modules/student/dashboard/view/StudentDashboard.vue'),
        },
        {
          path: 'internship',
          name: 'studentInternship',
          component: () => import('@/modules/student/internship/views/StudentInternship.vue'),
        },
        {
          path: 'internship/:id',
          name: 'studentInternshipDetail',
          props: true,
          component: () => import('@/modules/student/internship/views/StudentInternshipDetail.vue'),
        },
        {
          path: 'company',
          name: 'studentCompany',
          component: () => import('@/modules/student/company/view/StudentCompany.vue'),
        },
        {
          path: 'company/:id',
          name: 'studentCompanyDetail',
          props: true,
          component: () => import('@/modules/student/company/view/StudentCompanyDetail.vue'),
        },
        {
          path: 'application',
          name: 'studentApplication',
          component: () => import('@/modules/student/application/views/StudentApplications.vue'),
        },
        {
          path: 'application/:id',
          name: 'studentApplicationDetail',
          props: true,
          component: () =>
            import('@/modules/student/application/views/StudentApplicationDetail.vue'),
        },
        {
          path: 'notification',
          name: 'studentNotification',
          component: () => import('@/modules/student/notification/views/StudentNotification.vue'),
        },
        {
          path: 'profile',
          name: 'studentProfile',
          component: () => import('@/modules/student/profile/views/StudentProfile.vue'),
        },
      ],
    },
    {
      path: '/company',
      component: () => import('@/layouts/NavbarBaseLayout.vue'),
      redirect: { name: 'companyDashboard' },
      meta: { role: 'company' },
      children: [
        {
          path: 'dashboard',
          name: 'companyDashboard',
          component: () => import('@/modules/company/dashboard/views/CompanyDashboard.vue'),
        },
        {
          path: 'internship',
          name: 'companyInternship',
          component: () => import('@/modules/company/internship/views/CompanyInternship.vue'),
        },
        {
          path: 'application',
          name: 'companyApplication',
          component: () => import('@/modules/company/application/views/CompanyApplication.vue'),
        },
        {
          path: 'application/:id',
          name: 'companyApplicationDetail',
          props: true,
          component: () =>
            import('@/modules/company/application/views/CompanyApplicationDetail.vue'),
        },
        {
          path: 'notification',
          name: 'companyNotification',
          component: () => import('@/modules/company/notification/views/CompanyNotification.vue'),
        },
        {
          path: 'profile',
          name: 'companyProfile',
          component: () => import('@/modules/company/profile/views/CompanyProfile.vue'),
        },
      ],
    },
    {
      path: '/admin',
      component: () => import('@/layouts/NavbarBaseLayout.vue'),
      redirect: { name: 'adminDashboard' },
      meta: { role: 'admin' },
      children: [
        {
          path: 'dashboard',
          name: 'adminDashboard',
          component: () => import('@/modules/admin/dashboard/views/AdminDashboard.vue'),
        },
        {
          path: 'users',
          name: 'adminManageUser',
          component: () => import('@/modules/admin/manageUser/views/ManageUser.vue'),
        },
        {
          path: 'company',
          name: 'adminManageCompany',
          component: () => import('@/modules/admin/manageCompany/views/ManageCompany.vue'),
        },
        {
          path: 'company/:id',
          name: 'adminManageCompanyDetail',
          props: true,
          component: () => import('@/modules/admin/manageCompany/views/ManageCompanyDetail.vue'),
        },
        {
          path: 'students',
          name: 'adminManageStudent',
          component: () => import('@/modules/admin/manageStudent/views/ManageStudent.vue'),
        },
        {
          path: 'internship',
          name: 'adminInternship',
          component: () => import('@/modules/admin/internship/views/AdmintInternship.vue'),
        },
        {
          path: 'internship/:id',
          name: 'adminInternshipDetail',
          props: true,
          component: () => import('@/modules/admin/internship/views/AdminInternshpDetail.vue'),
        },
        {
          path: 'application',
          name: 'adminApplication',
          component: () => import('@/modules/admin/application/views/AdminApplication.vue'),
        },
        {
          path: 'application/:id',
          name: 'adminApplicationDetail',
          props: true,
          component: () => import('@/modules/admin/application/views/AdminApplicationDetail.vue'),
        },
        {
          path: 'tokens',
          name: 'adminToken',
          component: () => import('@/modules/admin/manageToken/views/ManageToken.vue'),
        },
        {
          path: 'notification',
          name: 'adminNotification',
          component: () => import('@/modules/admin/notification/views/AdminNotification.vue'),
        },
        {
          path: 'profile',
          name: 'adminProfile',
          component: () => import('@/modules/admin/profile/views/AdminProfile.vue'),
        },
      ],
    },
  ],
})

/**
 * the signed in user saved by the login, `null` when there's no token
 * or the saved user is missing or broken
 */
const signedInUser = (): User | null => {
  if (!localStorage.getItem('token')) return null

  try {
    return JSON.parse(localStorage.getItem('user') ?? 'null')
  } catch {
    return null
  }
}

/**
 * - a signed out user on a role page is sent to the login, then back to that page after signing in
 * - a signed in user on another role's page, or on login and register, is sent to its own dashboard
 *
 * this only guards the pages, the backend still checks the token and the role on every request
 */
router.beforeEach((to) => {
  const user = signedInUser()

  if (to.meta.role && !user) return { name: 'loginPage', query: { redirect: to.fullPath } }

  if (!user) return

  if ((to.meta.role && to.meta.role !== user.role) || to.meta.guestOnly)
    return { name: `${user.role}Dashboard` }
})

export default router
