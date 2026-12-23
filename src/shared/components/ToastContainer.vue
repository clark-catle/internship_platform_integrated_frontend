<script setup lang="ts">
import { CircleCheck, CircleX, X } from '@lucide/vue'
import { useToast } from '../composables/useToast'

const { toasts, removeToast } = useToast()
</script>

<template>
  <div class="fixed right-4 bottom-4 z-100 flex w-full max-w-sm flex-col gap-2">
    <TransitionGroup
      enter-from-class="translate-y-2 opacity-0"
      leave-to-class="translate-x-4 opacity-0"
      enter-active-class="transition duration-200"
      leave-active-class="transition duration-200"
    >
      <div
        v-for="toast in toasts"
        :key="toast.id"
        role="status"
        class="flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-sm text-card-foreground shadow-lg"
      >
        <CircleCheck v-if="toast.type === 'success'" class="h-5 w-5 shrink-0 text-success" />
        <CircleX v-else class="h-5 w-5 shrink-0 text-destructive" />

        <p class="flex-1">{{ toast.message }}</p>

        <button
          type="button"
          aria-label="Close"
          class="text-muted-foreground transition-colors hover:text-foreground"
          @click="removeToast(toast.id)"
        >
          <X class="h-4 w-4" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>
