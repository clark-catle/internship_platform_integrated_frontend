import type { skill } from '@/shared/types'
import { onMounted, ref, watch } from 'vue'
import { referenceApi } from '@/api/reference'
import { errorMessage } from '@/utils/renderError'
import { useToast } from '@/shared/composables/useToast'

export const useSkill = () => {
  const toast = useToast()
  const skills = ref<skill[]>([]) // every skill from the api
  const searchSkill = ref('')
  const skillResult = ref<skill[]>([])
  const showSkillChoices = ref(false)

  const search = () => {
    skillResult.value = skills.value.filter((v) =>
      v.name.toLocaleLowerCase().includes(searchSkill.value.toLowerCase()),
    )
  }

  watch(searchSkill, search)

  onMounted(async () => {
    try {
      skills.value = (await referenceApi.getSkills()).data
      search()
    } catch (e) {
      toast.error(errorMessage(e))
    }
  })

  return { searchSkill, skillResult, showSkillChoices }
}
