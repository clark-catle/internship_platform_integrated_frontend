import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import type { ChangePassword, Course, skill, Student, User, UserStudent } from '@/shared/types'
import type { StudentProfileSection } from '../type'
import { studentApi } from '@/api/student'
import { userApi } from '@/api/user'
import { errorMessage } from '@/utils/renderError'
import { useToast } from '@/shared/composables/useToast'

/** the form starts empty until the profile is created */
const emptyStudent = (): Student => ({
  id: 0,
  name: { first_name: '', last_name: '' },
  school: '',
  cellphone_number: '',
  course: null,
  location: { region: '', city: '' },
  student_skill: [],
})

export const useStudentProfile = () => {
  const router = useRouter()
  const toast = useToast()
  const sessionUser: User = JSON.parse(localStorage.getItem('user') ?? 'null')

  const user = reactive<UserStudent>({ ...sessionUser, student_info: emptyStudent() })
  const hasProfile = ref(false)
  const loading = ref(true)
  const saving = ref(false)
  const error = ref<string | null>(null)
  const passwordError = ref<string | null>(null)
  const activeSection = ref<StudentProfileSection>('student')

  /**
   * the api answers an empty array when the student has no profile yet,
   * then the form stays empty and saving will create the profile
   */
  const fetchProfile = async () => {
    try {
      const student = await studentApi.getProfile()

      hasProfile.value = !!student
      if (student) user.student_info = student
    } catch (e) {
      error.value = errorMessage(e)
    }
  }

  /**
   * removes the skill base on the `$id` that was passed
   * @param id
   * @returns
   */
  const removeSkill = (id: number) =>
    (user.student_info.student_skill = user.student_info.student_skill.filter(
      (val) => val.id !== id,
    ))

  /**
   * adding the skill that was picked in the skill choices
   * @param val
   */
  const addSkill = (val: skill) => {
    if (user.student_info.student_skill.some((v) => v.id === val.id)) return

    user.student_info.student_skill.push(val)
  }

  const addCourse = (val: Course) => (user.student_info.course = val)

  /**
   * creates the profile the first time, then edits it after,
   * the profile is fetched again so the form shows what was saved
   */
  const save = async () => {
    saving.value = true
    error.value = null

    const info = user.student_info
    const payload = {
      first_name: info.name.first_name,
      last_name: info.name.last_name,
      region: info.location.region,
      city: info.location.city,
      cellphone_number: info.cellphone_number,
      school: info.school,
      course_id: info.course?.id ?? null,
      skills_id: info.student_skill.map((val) => val.id),
    }

    try {
      const res = hasProfile.value
        ? await studentApi.editProfile(payload)
        : await studentApi.addProfile(payload)

      toast.success(res.message)
      await fetchProfile()
    } catch (e) {
      error.value = errorMessage(e)
    } finally {
      saving.value = false
    }
  }

  /**
   * changing of email isnt done yet in the backend
   * @param email
   */
  const changeEmail = (email: string) => {
    console.log('new email ' + email)
  }

  /**
   * the backend revokes every token of the user after changing the password,
   * so the session is cleared and the user has to sign in again
   * @param val
   */
  const changePassword = async (val: ChangePassword) => {
    passwordError.value = null

    try {
      const res = await userApi.changePassword({
        oldPassword: val.oldPassword,
        newPassword: val.newPassword,
        newPassword_confirmation: val.confirmPassword,
      })

      localStorage.removeItem('token')
      localStorage.removeItem('user')

      // shown on the login page so the user knows why they were signed out
      toast.success(`${res.message} Please sign in again.`)

      await router.replace({ name: 'loginPage' })
    } catch (e) {
      passwordError.value = errorMessage(e)
    }
  }

  onMounted(async () => {
    await fetchProfile()

    loading.value = false
  })

  return {
    user,
    hasProfile,
    loading,
    saving,
    error,
    passwordError,
    activeSection,
    save,
    addSkill,
    removeSkill,
    addCourse,
    changeEmail,
    changePassword,
  }
}
