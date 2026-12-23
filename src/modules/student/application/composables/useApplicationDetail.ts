import { onMounted, ref } from 'vue'
import type { application as ApplicationType } from '@/shared/types'
import { applicationApi } from '@/api/application'
import { renderError } from '@/utils/renderError'

export const useApplicationDetail = (id: number) => {
  const application = ref<ApplicationType>()
  const loading = ref(true)
  const resumeError = ref<string | null>(null)

  onMounted(async () => {
    try {
      application.value = (await applicationApi.getById(id)).data
    } catch (e) {
      // not found or not the student's application, the empty state is shown
      console.error(e)
    } finally {
      loading.value = false
    }
  })

  /**
   * the resume endpoint needs the bearer token, so the file is
   * fetched as a blob then opened in a new tab
   */
  const openResume = async () => {
    resumeError.value = null

    // opened before the await so the browser doesnt block it as a popup
    const tab = window.open('', '_blank')

    try {
      const blob = await applicationApi.getResume(id)

      if (tab) tab.location.href = URL.createObjectURL(blob)
    } catch (e) {
      tab?.close()
      resumeError.value = renderError(e).message
    }
  }

  return { application, loading, resumeError, openResume }
}
