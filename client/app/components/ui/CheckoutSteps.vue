<template>
  <ol class="grid grid-cols-3 border-t border-ink">
    <li
      v-for="(step, index) in steps"
      :key="step.label"
      class="flex items-baseline gap-2 border-r border-line py-4 pr-3 last:border-r-0 sm:gap-3 sm:pr-6"
    >
      <span
        class="font-mono text-[11px] font-medium"
        :class="currentStep >= index ? 'text-accent-500' : 'text-ink-400'"
      >
        {{ String(index + 1).padStart(2, '0') }}
      </span>
      <span
        class="font-mono text-[10px] uppercase leading-4 tracking-[0.12em] sm:text-[11px]"
        :class="currentStep === index ? 'text-ink' : currentStep > index ? 'text-ink-600' : 'text-ink-400'"
      >
        {{ step.label }}
      </span>
      <UIcon
        v-if="currentStep > index"
        name="i-lucide-check"
        class="ml-auto size-3.5 text-ink-500"
        aria-hidden="true"
      />
    </li>
  </ol>
</template>

<script setup lang="ts">
defineProps<{
  steps: { label: string }[]
  currentStep: number
}>()
</script>
