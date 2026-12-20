<template>
  <form class="flex items-end gap-3 border-b border-ink pb-2" role="search" @submit.prevent="$emit('search')">
    <UIcon name="i-lucide-search" class="mb-2 size-5 shrink-0 text-ink-500" aria-hidden="true" />
    <label for="event-search" class="sr-only">Buscar eventos</label>
    <input
      id="event-search"
      :value="modelValue"
      type="search"
      placeholder="Buscar eventos, artistas, locais"
      class="w-full min-w-0 bg-transparent py-2 text-lg font-medium tracking-[-0.01em] text-ink outline-none placeholder:text-ink-400 sm:text-2xl"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <button
      type="submit"
      class="mono-meta shrink-0 bg-ink px-4 py-2.5 text-paper transition-colors hover:bg-accent-500"
    >
      Buscar
    </button>
  </form>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: string
}>()

defineEmits<{
  'update:modelValue': [value: string]
  search: []
}>()
</script>
