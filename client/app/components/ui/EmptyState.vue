<template>
  <div class="border-t border-line py-16">
    <div class="max-w-xl">
      <span class="flex size-10 items-center justify-center border border-line text-ink-500">
        <UIcon :name="icon" class="size-5" />
      </span>
      <p class="mono-meta mt-6 text-accent-500">Sem resultados</p>
      <h3 class="mt-3 text-2xl font-bold tracking-[-0.02em] text-ink">{{ title }}</h3>
      <p v-if="description" class="mt-3 text-sm leading-relaxed text-ink-500">
        {{ description }}
      </p>
      <UButton
        v-if="actionLabel"
        :to="actionTo"
        color="primary"
        :label="actionLabel"
        class="mt-6"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  icon: string
  title: string
  description?: string
  actionLabel?: string
  actionTo?: string
}>()
</script>
