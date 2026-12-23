<script setup lang="ts">
import InputBase from '@/shared/components/InputBase.vue'
import LabelBase from '@/shared/components/LabelBase.vue'
import type { Student } from '@/shared/types'
import { User } from '@lucide/vue'
import { Motion } from 'motion-v'

const student = defineModel<Student>('student', { required: true })

defineProps<{
  /** the basic info can only be filled in when the profile is created */
  locked: boolean
}>()
</script>

<template>
  <Motion
    as="div"
    :initial="{ opacity: 0, x: 10 }"
    :animate="{ opacity: 1, x: 0 }"
    class="bg-card rounded-2xl border border-border shadow-card p-6 space-y-4"
  >
    <h3 class="font-semibold text-foreground flex items-center gap-2">
      <User class="w-4 h-4" /> Basic Information
    </h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div class="space-y-1.5">
        <LabelBase>First Name</LabelBase>
        <InputBase v-model="student.name.first_name" :disabled="locked" class="rounded-xl" :class="{ 'bg-muted': locked }" />
      </div>
      <div class="space-y-1.5">
        <LabelBase>Last Name</LabelBase>
        <InputBase v-model="student.name.last_name" :disabled="locked" class="rounded-xl" :class="{ 'bg-muted': locked }" />
      </div>
      <div class="space-y-1.5">
        <LabelBase>Cellphone Number</LabelBase>
        <InputBase v-model="student.cellphone_number" :disabled="locked" class="rounded-xl" :class="{ 'bg-muted': locked }" />
      </div>
      <div class="space-y-1.5">
        <LabelBase>City</LabelBase>
        <InputBase v-model="student.location.city" :disabled="locked" class="rounded-xl" :class="{ 'bg-muted': locked }" />
      </div>
      <div class="space-y-1.5">
        <LabelBase>Region</LabelBase>
        <InputBase v-model="student.location.region" :disabled="locked" class="rounded-xl" :class="{ 'bg-muted': locked }" />
      </div>
    </div>
  </Motion>
</template>
