import { onMounted, ref } from 'vue'
import type { company as CompanyType, internship } from '@/shared/types'
import { companyApi } from '@/api/company'
import { internshipApi } from '@/api/internship'
import { errorMessage, isNotFound } from '@/utils/renderError'
import { useToast } from '@/shared/composables/useToast'

export const useCompanyDetail = (id: number) => {
  const toast = useToast()
  const company = ref<CompanyType>()
  const internships = ref<internship[]>([])
  const loading = ref(true)

  /**
   * the api doesnt have an endpoint for the internship of a company yet,
   * so all the internship is fetched then only the internship of this company is kept
   */
  onMounted(async () => {
    const [companyRes, internshipRes] = await Promise.allSettled([
      companyApi.getById(id),
      internshipApi.getAll(),
    ])

    if (companyRes.status === 'fulfilled') company.value = companyRes.value.data
    else if (!isNotFound(companyRes.reason)) toast.error(errorMessage(companyRes.reason))

    if (internshipRes.status === 'fulfilled')
      internships.value = internshipRes.value.data.filter((val) => val.company?.id === id)
    else toast.error(errorMessage(internshipRes.reason))

    loading.value = false
  })

  return { company, internships, loading }
}
