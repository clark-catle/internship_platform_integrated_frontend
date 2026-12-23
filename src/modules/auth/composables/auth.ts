import { reactive, ref } from 'vue'
import type { SigninError, signInForm, SignupError, signUpForm } from '../types'
import type { RegisterValidRole, userRole } from '@/shared/types'
import { useRoute, useRouter } from 'vue-router'
import { auth } from '@/api/authentication'
import { renderError } from '@/utils/renderError'
import { useToast } from '@/shared/composables/useToast'

/**
 * the page the route guard sent the user away from, only an in-app path is
 * accepted so `?redirect=https://evil.com` or `//evil.com` cant leave the site
 * @param value
 */
const safeRedirect = (value: unknown) =>
  typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') ? value : null

export const useSignIn = () => {
  const form = reactive<signInForm>({
    email: '',
    password: '',
  })
  const loading = ref(false)
  const router = useRouter()
  const route = useRoute()
  const toast = useToast()
  const error = ref<string | null>(null)
  const fieldErrors = ref<SigninError>({})

  const signIn = async () => {
    loading.value = true
    error.value = null
    fieldErrors.value = {}

    try {
      const res = await auth.login(form.email, form.password)

      localStorage.setItem('token', res.token)
      localStorage.setItem('user', JSON.stringify(res.user))
      toast.success(res.message)

      // if the redirect is another role's page, the route guard sends the user to its own dashboard
      await router.replace(
        safeRedirect(route.query.redirect) ?? { name: `${res.user.role}Dashboard` },
      )
    } catch (e) {
      const parsed = renderError<keyof signInForm>(e)
      error.value = parsed.message
      fieldErrors.value = parsed.fieldErrors
    } finally {
      loading.value = false
    }
  }

  return { form, signIn, loading, error, fieldErrors }
}

export const useSignUp = () => {
  const form = reactive<{ acc: signUpForm; role?: RegisterValidRole }>({
    acc: { email: '', password: '', confirm_password: '' },
    role: undefined,
  })
  const step = ref<number>(1)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const router = useRouter()
  const toast = useToast()
  const fieldErrors = ref<SignupError>({})

  const changeRole = (value: RegisterValidRole) => {
    step.value = 2
    form.role = value
  }

  const toggleLoading = () => (loading.value = !loading.value)

  const signUp = async () => {
    if (!form.role) return

    toggleLoading()

    try {
      const res = await auth.register(
        form.acc.email,
        form.acc.password,
        form.acc.confirm_password,
        form.role,
      )

      toast.success(res.message)

      await router.replace({ name: 'landingPage' })
    } catch (e) {
      const parsed = renderError<keyof signUpForm>(e)
      error.value = parsed.message
      fieldErrors.value = parsed.fieldErrors
    } finally {
      loading.value = false
    }
  }

  return { form, loading, step, changeRole, signUp, error, fieldErrors }
}
