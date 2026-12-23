import { onMounted, ref } from 'vue'
import type { application, applicationStatusTab } from '@/shared/types'
import { applicationApi } from '@/api/application'
import { renderError } from '@/utils/renderError'

export const useApplication = () => {
  const applications = ref<application[]>([])
  const filteredApplication = ref<application[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const activeTab = ref<applicationStatusTab>('all')

  const changeTab = (val: applicationStatusTab) => {
    activeTab.value = val

    if (val === 'all') return (filteredApplication.value = applications.value)

    filteredApplication.value = applications.value.filter((v) => v.status === val)
  }

  /**
   * a student without a profile gets a 409 from the api,
   * its message is shown instead of the list
   */
  onMounted(async () => {
    loading.value = true

    try {
      const res = await applicationApi.getAll()

      applications.value = res.data
      changeTab(activeTab.value)
    } catch (e) {
      error.value = renderError(e).message
    } finally {
      loading.value = false
    }
  })

  return { applications, filteredApplication, loading, error, activeTab, changeTab }
}
