<template>
  <div class="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
    <div v-for="n in count" :key="n" class="animate-pulse">
      <div class="aspect-[4/5] bg-ink-100" />
      <div class="mt-4 space-y-3">
        <div class="h-3 w-28 bg-ink-100" />
        <div class="h-5 w-3/4 bg-ink-100" />
        <div class="h-3 w-1/2 bg-ink-100" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    count?: number
  }>(),
  { count: 6 },
)
</script>
