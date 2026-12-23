import type { signInForm, signUpForm } from '@/modules/auth/types'
import type { LucideIcon } from '@lucide/vue'
import type { ComputedRef } from 'vue'

export type internshipSetup = 'on site' | 'hybrid' | 'remote'

export type internshipDurationUnit = 'hr' | 'day' | 'month'

export type internshipDuration = {
  duration: number
  durationUnit: internshipDurationUnit
}

export type internshipAllowance = 'non' | 'provided' | 'discuss'

export type internshipCategory = 'technology' | 'design' | 'marketing' | 'finance' | 'data science'

export type buttonBase = {
  variant?: 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  size?: 'sm' | 'lg' | 'icon'
}

export type userRole = 'company' | 'student' | 'admin'

export type RegisterValidRole = Exclude<userRole, 'admin'>

export type landingFeaturedSection = internshipDuration & {
  id: string
  company: string
  role: string
  type: internshipSetup
  category: internshipCategory
  skills: string[]
  location: string
  allowance: internshipAllowance
  isFeatured: boolean
}

export type whySectionColor = 'indigo' | 'green' | 'rose' | 'amber'

export type whyFeature = {
  icon: LucideIcon
  title: string
  desc: string
  color: whySectionColor
}

export type navItems = {
  icon: LucideIcon
  label: string
  hrefTo: string
  badge?: ComputedRef<number>
}

export type notificationType = 'submitted' | 'accepted' | 'rejected' | 'report'

export type emptyStateProps = {
  icon: LucideIcon
  title: string
  description?: string
  action?: {
    action: () => void
    actionLabel: string
  }
}

export type applicationStatus = 'pending' | 'in review' | 'accepted' | 'rejected'

export type applicationProgress = 'applied' | 'interview' | 'decision'

export type apiMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export type requestArg<T> = {
  endpoint: string
  body?: T
  method?: apiMethod
  version?: string
  options?: RequestInit
}

export type ApiResponse<R> = R | ErrorResponse

export type internship = {
  id: number
  title: string
  description: string
  requirements: string
  setup: internshipSetup
  location: LocationType
  allowance: internshipAllowance
  duration: number
  duration_unit: internshipDurationUnit
  internship_skill: skill[]
  companyId?: number
  /** only sent by the api when the company was loaded with the internship */
  company?: company
  deleted_at?: string | null
  admin_deleted_at?: string | null
  admin_deleted_by?: number | null
}

export type skill = {
  id: number
  name: string
}

export type company = {
  id: number
  company_name: string
  description: string
  website: string
  is_verified: boolean
  location: LocationType
  /** the api doesnt send it, the logo is fetched through `/company/{id}/logo` */
  logo_url?: string
  internshipId?: number[]
}

export type LocationType = {
  region: string
  city: string
}

export type notification = {
  /** uuid from the backend */
  id: string
  data: notificationData
  read_at: string | null
  created_at: string
}

export type notificationData = {
  type: notificationDataType
  /** missing on notifications that arent about an application, e.g. company verification */
  application_id?: number
  title: string
  message: string
}

export type notificationDataType = 'success' | 'warning' | 'info'

export type application = {
  id: number
  status: applicationStatus
  progress: applicationProgress
  applied_at: string
  internshipId?: number
  student?: Student
  /** the api sends the internship (with its company) instead of `internshipId` */
  internship?: internship
}

export type User = {
  id: number
  email: string
  status: UserStatus
  role: UserRole
}

export type UserStatus = 'active' | 'block' | 'deleted'

export type UserRole = 'student' | 'company' | 'admin'

export type Course = {
  id: number
  name: string
}

export type Student = {
  id: number
  name: {
    first_name: string
    last_name: string
  }
  school: string
  cellphone_number: string
  course: Course | null
  location: LocationType
  student_skill: skill[]
}

export type UserStudent = User & {
  student_info: Student
}

export type UserCompany = User & {
  company_info: company
}

export type applicationStatusTab = applicationStatus | 'all'

export type ProfileSection = 'company' | 'student' | 'education' | 'password' | 'email'

export type ChangePassword = {
  oldPassword: string
  newPassword: string
  confirmPassword: string
}

export type notificationProp = {
  notification: notification
  index: number
}

export type notificationIconType = {
  icon: LucideIcon
  bg: string
  color: string
}

export type UserStatusWithoutDelete = Exclude<UserStatus, 'deleted'>

export type applicationActionButtonProps = {
  status: applicationStatus
  progress: applicationProgress
}

export type actionbutton = 'nextStep' | 'accepted' | 'rejected' | 'revertReject'

export type AdminToken = {
  id: number
  token: string
  expiresAt: string
  usedAt: string | null
}

export type ErrorResponse<T extends string = string> = {
  message: string
  errors: Partial<Record<T, string[]>>
}

export type LoginPayload = signInForm

export type RegisterPayload = signUpForm & { role: RegisterValidRole }

export type LoginResponse = {
  message: string
  token: string
  user: User
}

export type GenericResponse = { message: string }

/** laravel wraps every `JsonResource` and resource collection in `data` */
export type DataResponse<T> = { data: T }

export type StudentPayload = {
  first_name: string
  last_name: string
  region: string
  city: string
  cellphone_number: string
  school: string
  course_id: number | null
  skills_id: number[]
}

export type ChangePasswordPayload = {
  oldPassword: string
  newPassword: string
  newPassword_confirmation: string
}
