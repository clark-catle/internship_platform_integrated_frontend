<script setup lang="ts">
import { onUnmounted, ref, watch } from 'vue'
import { companyApi } from '@/api/company'
import type { company as CompanyType } from '../types'

const { company } = defineProps<{
  company: CompanyType | undefined
}>()

const src = ref<string | null>(null)

const revoke = () => {
  if (src.value?.startsWith('blob:')) URL.revokeObjectURL(src.value)
}

/**
 * the logo endpoint needs the bearer token so it cant be used as `<img src>` directly,
 * the logo is fetched as a blob then turned into an object url
 */
watch(
  () => company,
  async (val) => {
    revoke()
    src.value = null

    if (!val) return

    // mock data already has a url
    if (val.logo_url) return (src.value = val.logo_url)

    try {
      src.value = URL.createObjectURL(await companyApi.getLogo(val.id))
    } catch {
      // no logo uploaded, the first letter of the company name is shown instead
    }
  },
  { immediate: true },
)

onUnmounted(revoke)
</script>

<template>
  <img v-if="src" :src="src" :alt="company?.company_name" class="object-cover" />
  <div v-else class="flex items-center justify-center">
    {{ company?.company_name[0]?.toUpperCase() ?? 'C' }}
  </div>
</template>
