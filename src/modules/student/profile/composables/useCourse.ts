import type { Course } from '@/shared/types'
import { onMounted, ref, watch } from 'vue'
import { referenceApi } from '@/api/reference'
import { errorMessage } from '@/utils/renderError'
import { useToast } from '@/shared/composables/useToast'

export const useCourse = () => {
  const toast = useToast()
  const courses = ref<Course[]>([]) // every course from the api
  const searchCourse = ref('')
  const courseResult = ref<Course[]>([])
  const showCourseChoices = ref(false)

  const search = () => {
    courseResult.value = courses.value.filter((v) =>
      v.name.toLocaleLowerCase().includes(searchCourse.value.toLowerCase()),
    )
  }

  watch(searchCourse, search)

  onMounted(async () => {
    try {
      courses.value = (await referenceApi.getCourses()).data
      search()
    } catch (e) {
      toast.error(errorMessage(e))
    }
  })

  return { searchCourse, courseResult, showCourseChoices }
}
