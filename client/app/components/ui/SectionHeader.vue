<template>
  <div class="border-t border-ink pt-4">
    <div class="flex flex-wrap items-end justify-between gap-6">
      <div class="max-w-3xl">
        <p v-if="index || eyebrow" class="mono-meta flex items-center gap-2 text-ink-500">
          <span v-if="index" class="text-accent-500">{{ index }}</span>
          <span v-if="index && eyebrow" aria-hidden="true" class="text-ink-300">/</span>
          <span v-if="eyebrow">{{ eyebrow }}</span>
        </p>
        <h2 class="display-m mt-3 text-ink">
          {{ title }}
        </h2>
        <p v-if="description" class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-500 sm:text-base">
          {{ description }}
        </p>
      </div>
      <slot name="action">
        <NuxtLink
          v-if="actionTo && actionLabel"
          :to="actionTo"
          class="group mono-meta inline-flex items-center gap-2 border-b border-ink pb-1 text-ink transition-colors hover:border-accent hover:text-accent-500"
        >
          {{ actionLabel }}
          <UIcon
            name="i-lucide-arrow-up-right"
            class="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </NuxtLink>
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  index?: string
  eyebrow?: string
  title: string
  description?: string
  actionLabel?: string
  actionTo?: string
}>()
</script>
