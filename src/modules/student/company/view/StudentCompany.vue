<script setup lang="ts">
import CompanyListBase from '@/shared/components/CompanyListBase.vue'
import LoadingBase from '@/shared/components/LoadingBase.vue'
import { useCompany } from '../composables/useCompany'

const { companies, isVerified, search, loading, error } = useCompany()
</script>

<template>
  <LoadingBase v-if="loading" />

  <template v-else>
    <p v-if="error" class="main-wrapper pb-0 text-sm text-destructive">{{ error }}</p>

    <CompanyListBase
      v-model:search="search"
      v-model:is-verified="isVerified"
      :companies="companies"
      @toggle-is-verified="isVerified = !isVerified"
    />
  </template>
</template>
