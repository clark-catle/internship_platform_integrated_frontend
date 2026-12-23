import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { internshipApi } from '@/api/internship'
import { applicationApi } from '@/api/application'
import { studentApi } from '@/api/student'
import { errorMessage, isNotFound, renderError } from '@/utils/renderError'
import { useToast } from '@/shared/composables/useToast'
import type { application, internship as InternshipType, Student } from '@/shared/types'

export const useInternshipDetail = () => {
  const route = useRoute()
  const toast = useToast()
  const id = Number(route.params.id)

  const internship = ref<InternshipType>()
  const student = ref<Student | null>(null)
  const applications = ref<application[]>([])
  const loading = ref(true)
  const applying = ref(false)
  const applyError = ref<string | null>(null)

  const company = computed(() => internship.value?.company)

  const alreadyApplied = computed(() =>
    applications.value.some((val) => val.internship?.id === id),
  )

  /**
   * the profile and the applications are only needed for the apply button,
   * a student without a profile gets an error on both, so they dont block the page
   */
  onMounted(async () => {
    const [internshipRes, studentRes, applicationRes] = await Promise.allSettled([
      internshipApi.getById(id),
      studentApi.getProfile(),
      applicationApi.getAll(),
    ])

    if (internshipRes.status === 'fulfilled') internship.value = internshipRes.value.data
    else if (!isNotFound(internshipRes.reason))
      toast.error(errorMessage(internshipRes.reason))
    if (studentRes.status === 'fulfilled') student.value = studentRes.value
    if (applicationRes.status === 'fulfilled') applications.value = applicationRes.value.data

    loading.value = false
  })

  /**
   * applies to the internship, if `resume` is missing the backend
   * uses the resume saved in the student profile
   * @param resume
   * @returns true when the application was submitted
   */
  const apply = async (resume?: File) => {
    applying.value = true
    applyError.value = null

    try {
      const res = await internshipApi.apply(id, resume)

      applications.value.push(res.application)
      toast.success(res.message)

      return true
    } catch (e) {
      applyError.value = renderError(e).message

      return false
    } finally {
      applying.value = false
    }
  }

  return { internship, company, student, loading, alreadyApplied, applying, applyError, apply }
}
