<template>
  <header class="mb-8 border-b border-line pb-6">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p v-if="eyebrow" class="mono-meta text-ink-500">{{ eyebrow }}</p>
        <h1 class="mt-2 text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
          {{ title }}
        </h1>
      </div>
      <div v-if="$slots.default" class="flex flex-wrap items-center gap-2">
        <slot />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  eyebrow?: string
}>()
</script>
