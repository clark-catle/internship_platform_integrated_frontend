<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useCompanyDetail } from '../composables/useCompanyDetail'
import CompanyDetailBase from '@/shared/components/CompanyDetailBase.vue'
import LoadingBase from '@/shared/components/LoadingBase.vue'

const route = useRoute()
const { company, internships, loading } = useCompanyDetail(Number(route.params.id))
</script>

<template>
  <LoadingBase v-if="loading" />

  <CompanyDetailBase v-else :company="company" :internship="internships" />
</template>
