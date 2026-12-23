import { onMounted, ref, watch } from 'vue'
import type { company } from '@/shared/types'
import { companyApi } from '@/api/company'
import { renderError } from '@/utils/renderError'

export const useCompany = () => {
  const mainData = ref<company[]>([]) // every company from the api
  const companies = ref<company[]>([]) // result of the search or verified filter
  const isVerified = ref(false)
  const search = ref('')
  const loading = ref(false)
  const error = ref<string | null>(null)

  /**
   * filter the companies by its name, description, and location,
   * then only the verified one if `isVerified` is true
   */
  const searchAndFilter = () => {
    const query = search.value.toLocaleLowerCase()

    const searched = query
      ? mainData.value.filter(
          (val) =>
            val.company_name.toLocaleLowerCase().includes(query) ||
            val.description.toLocaleLowerCase().includes(query) ||
            val.location.city.toLocaleLowerCase().includes(query) ||
            val.location.region.toLocaleLowerCase().includes(query),
        )
      : mainData.value

    companies.value = isVerified.value ? searched.filter((val) => val.is_verified) : searched
  }

  watch([search, isVerified], searchAndFilter)

  /**
   * the api doesnt have a search or filter yet,
   * so all company is fetched once then filtered here
   */
  onMounted(async () => {
    loading.value = true

    try {
      const res = await companyApi.getAll()

      mainData.value = res.data
      searchAndFilter()
    } catch (e) {
      error.value = renderError(e).message
    } finally {
      loading.value = false
    }
  })

  return { companies, isVerified, search, loading, error }
}
