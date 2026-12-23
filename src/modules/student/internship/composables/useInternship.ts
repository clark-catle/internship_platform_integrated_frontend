import { computed, onMounted, reactive, ref, watch } from 'vue'
import type { filtersType, filterTypeKey } from '../type'
import type { internship } from '@/shared/types'
import { internshipApi } from '@/api/internship'
import { renderError } from '@/utils/renderError'

export const useInternship = () => {
  const mainData = ref<internship[]>([]) // every internship from the api
  const internships = ref<internship[]>([]) // result of the filter or search
  const loading = ref(false)
  const error = ref<string | null>(null)
  const searchQuery = ref('')
  const filter = reactive<filtersType>({ setup: 'all', allowance: 'all' })

  /**
   * the api doesnt have a search or filter yet,
   * so all internship is fetched once then filtered here
   */
  const fetchInternships = async () => {
    loading.value = true
    error.value = null

    try {
      const res = await internshipApi.getAll()

      mainData.value = res.data
      searchAndFilter()
    } catch (e) {
      error.value = renderError(e).message
    } finally {
      loading.value = false
    }
  }

  /**
   * filter the internship by its description, requirements, title, and title skill
   * then filtert the internship list if the filter.setup and filter.allowance isnt all value
   */
  const search = () => {
    if (!searchQuery.value) {
      clearFilter()
      return
    }

    searchAndFilter()
  }

  /**
   * adding the filter then filtering the internship list
   * @param key
   * @param val
   * @returns
   */
  const addFilter = <K extends filterTypeKey>(key: K, val: filtersType[K]) => {
    filter[key] = val

    searchAndFilter()
  }

  const searchAndFilter = () => {
    const query = searchQuery.value.toLowerCase()

    /**
     * if the `searchQuery` isnt an empty string, meaning there's something to be searched
     * so it will be filtered, but if there no, it will just return all the internship
     */
    const searchResult =
      query !== ''
        ? mainData.value.filter(
            (v) =>
              v.description.toLowerCase().includes(query) ||
              v.requirements.toLowerCase().includes(query) ||
              v.title.toLowerCase().includes(query) ||
              v.internship_skill.some((skill) => skill.name.toLowerCase().includes(query)),
          )
        : mainData.value

    /**
     * if the filter value doesnt have an all, it means it would proceed to filtering,
     * but if both is all value then it will just return the search result
     */
    const filterResult = Object.values(filter).some((val) => val !== 'all')
      ? searchResult.filter(
          (v) =>
            (filter.allowance === 'all' || v.allowance === filter.allowance) &&
            (filter.setup === 'all' || v.setup === filter.setup),
        )
      : searchResult

    internships.value = filterResult
  }

  /**
   * clears the filter by making the filte.setup and filter.allowance value intno all
   * and retaining the default value of internship list
   */
  const clearFilter = () => {
    filter.setup = 'all'
    filter.allowance = 'all'
    searchQuery.value = ''
    internships.value = mainData.value
  }

  const countFilter = computed(() => {
    const filterCount = Object.values(filter).filter((v) => v !== 'all').length

    const search = searchQuery.value !== ''

    return search ? filterCount + 1 : filterCount
  })

  watch(searchQuery, () => {
    if (searchQuery.value === '') searchAndFilter()
  })

  onMounted(fetchInternships)

  return {
    internships,
    loading,
    error,
    searchQuery,
    search,
    filter,
    addFilter,
    clearFilter,
    countFilter,
  }
}
