import { onMounted, ref } from 'vue'
import type { company as CompanyType, internship } from '@/shared/types'
import { companyApi } from '@/api/company'
import { internshipApi } from '@/api/internship'

export const useCompanyDetail = (id: number) => {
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

    if (internshipRes.status === 'fulfilled')
      internships.value = internshipRes.value.data.filter((val) => val.company?.id === id)

    loading.value = false
  })

  return { company, internships, loading }
}
