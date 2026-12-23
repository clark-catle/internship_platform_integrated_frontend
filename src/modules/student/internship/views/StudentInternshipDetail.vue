<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { CheckCircle2, FileText, Upload } from '@lucide/vue'
import InternshipDetailBase from '@/shared/components/InternshipDetailBase.vue'
import { useInternshipDetail } from '@/modules/student/internship/composables/useInternshipDetail'
import ConfirmDialog from '@/shared/components/ConfirmDialog.vue'
import LoadingBase from '@/shared/components/LoadingBase.vue'

const router = useRouter()
const { internship, company, student, loading, alreadyApplied, applying, applyError, apply } =
  useInternshipDetail()

const applyOpen = ref(false)
const selectedResume = ref<File>()

const onResumeChange = (event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (file) selectedResume.value = file
}

const closeApply = () => {
  applyOpen.value = false
  selectedResume.value = undefined
}

const submitApplication = async () => {
  if (applying.value) return

  const applied = await apply(selectedResume.value)
  if (!applied) return

  closeApply()
  router.push({ name: 'studentApplication' })
}
</script>

<template>
  <LoadingBase v-if="loading" />

  <InternshipDetailBase v-else :internship="internship" :company="company">
    <template #applyButton>
      <div>
        <span
          v-if="alreadyApplied"
          class="badge-success inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium"
        >
          <CheckCircle2 class="h-4 w-4" />
          Already applied
        </span>

        <!-- the backend refuses an application from a student without a profile -->
        <RouterLink
          v-else-if="!student"
          :to="{ name: 'studentProfile' }"
          class="rounded-xl border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-secondary"
        >
          Complete your profile to apply
        </RouterLink>

        <button
          v-else
          type="button"
          class="rounded-xl gradient-primary px-5 py-2.5 text-sm font-medium text-white hover:opacity-90"
          @click="applyOpen = true"
        >
          Apply now
        </button>
      </div>
    </template>

    <template #confirmDialog>
      <ConfirmDialog
        v-if="applyOpen && student"
        title="Apply to this internship"
        :description="`Submitting as ${student.name.first_name} ${student.name.last_name}. Attach a resume, or leave it empty to use the resume in your profile.`"
        :confirm-label="applying ? 'Submitting...' : 'Submit application'"
        @confirm="submitApplication"
        @cancel="closeApply"
      >
        <label
          class="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-border px-3.5 py-3 text-sm text-foreground hover:bg-secondary"
        >
          <FileText v-if="selectedResume" class="h-4 w-4 text-muted-foreground" />
          <Upload v-else class="h-4 w-4 text-muted-foreground" />
          <span class="truncate">{{
            selectedResume?.name || 'Attach a resume (PDF or DOC)'
          }}</span>
          <input type="file" accept=".pdf,.doc,.docx" class="hidden" @change="onResumeChange" />
        </label>

        <p v-if="applyError" class="mt-2 text-xs text-destructive">{{ applyError }}</p>
      </ConfirmDialog>
    </template>
  </InternshipDetailBase>
</template>
