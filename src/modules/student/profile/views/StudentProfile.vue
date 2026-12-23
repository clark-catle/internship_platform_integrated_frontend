<script setup lang="ts">
import { computed } from 'vue'
import { Save } from '@lucide/vue'
import ButtonBase from '@/shared/components/ButtonBase.vue'
import { useStudentProfile } from '../composables/useStudentProfile.ts'
import EducationFormSection from '../components/EducationFormSection.vue'
import ProfileBase from '@/shared/components/ProfileBase.vue'
import SectionBase from '@/shared/components/SectionBase.vue'
import EmailSection from '@/shared/components/EmailSection.vue'
import ChangePassword from '@/shared/components/ChangePassword.vue'
import StudentFormSection from '../components/StudentFormSection.vue'

const {
  user,
  hasProfile,
  loading,
  saving,
  error,
  passwordError,
  activeSection,
  save,
  addSkill,
  removeSkill,
  addCourse,
  changeEmail,
  changePassword,
} = useStudentProfile()

// before the profile is created there's no name yet, the email is shown instead
const name = computed(
  () =>
    `${user.student_info.name.first_name} ${user.student_info.name.last_name}`.trim() ||
    user.email,
)
</script>

<template>
  <ProfileBase :loading="loading" :name="name" :email="user.email">
    <template #page-sub-title>
      <p class="text-muted-foreground mt-1">
        {{
          hasProfile
            ? 'Complete your profile to attract better opportunities'
            : 'Fill in your basic information and education, then save to create your profile'
        }}
      </p>
      <p v-if="error" class="mt-2 text-sm text-destructive">{{ error }}</p>
    </template>

    <template #save-action-button>
      <ButtonBase
        v-if="activeSection === 'student' || activeSection === 'education'"
        @click="save"
        :disabled="saving"
        class="gradient-primary text-white border-0 rounded-xl gap-2 shadow-glow hover:opacity-90"
      >
        <Save class="w-4 h-4" /> {{ saving ? 'Saving...' : 'Save Changes' }}
      </ButtonBase>
    </template>

    <template #tab-section>
      <SectionBase
        v-model:activeSection="activeSection"
        :section="['student', 'education', 'email', 'password']"
      />
    </template>

    <template #form-section>
      <StudentFormSection
        v-if="activeSection === 'student'"
        v-model:student="user.student_info"
        :locked="hasProfile"
      />

      <EducationFormSection
        v-else-if="activeSection === 'education'"
        v-model:user="user"
        @addSkill="addSkill"
        @removeSkill="removeSkill"
        @addCourse="addCourse"
      />

      <EmailSection
        v-model:user="user"
        @changeEmail="changeEmail"
        v-else-if="activeSection === 'email'"
      />

      <ChangePassword
        v-else-if="activeSection === 'password'"
        :error="passwordError"
        @changePassword="changePassword"
      />
    </template>
  </ProfileBase>
</template>
