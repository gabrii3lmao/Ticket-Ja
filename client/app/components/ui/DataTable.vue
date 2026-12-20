<template>
  <div class="border-y border-line">
    <div v-if="$slots.toolbar" class="flex flex-wrap items-center gap-3 border-b border-line py-3">
      <slot name="toolbar" />
    </div>

    <div class="overflow-x-auto">
      <table class="w-full min-w-[640px] border-collapse text-sm [&_tbody_td]:px-3 [&_tbody_td]:py-4 [&_tbody_td]:align-top [&_tbody_tr]:border-b [&_tbody_tr]:border-line [&_tbody_tr]:transition-colors [&_tbody_tr:hover]:bg-surface [&_thead_th]:px-3 [&_thead_th]:py-3 [&_thead_th]:text-left [&_thead_th]:font-mono [&_thead_th]:text-[10px] [&_thead_th]:font-medium [&_thead_th]:uppercase [&_thead_th]:tracking-[0.12em] [&_thead_th]:text-ink-500">
        <thead>
          <tr class="border-b border-ink">
            <slot name="head" />
          </tr>
        </thead>
        <tbody>
          <template v-if="loading">
            <tr v-for="i in skeletonRows" :key="`skeleton-${i}`" class="border-b border-line">
              <td v-for="c in columns" :key="`skeleton-${i}-${c}`" class="px-3 py-4">
                <div class="h-4 w-full max-w-32 animate-pulse bg-ink-100" />
              </td>
            </tr>
          </template>
          <tr v-else-if="empty">
            <td :colspan="columns" class="px-3 py-16 text-center">
              <p class="mono-meta text-ink-500">{{ empty }}</p>
            </td>
          </tr>
          <slot v-else name="body" />
        </tbody>
      </table>
    </div>

    <div v-if="totalPages > 1" class="flex items-center justify-between border-t border-line py-4">
      <p class="mono-meta text-ink-500">
        Página {{ String(page).padStart(2, '0') }} / {{ String(totalPages).padStart(2, '0') }}
      </p>
      <div class="flex gap-2">
        <UButton
          color="neutral"
          variant="outline"
          size="sm"
          icon="i-lucide-arrow-left"
          aria-label="Página anterior"
          :disabled="page <= 1"
          @click="$emit('update:page', page - 1)"
        />
        <UButton
          color="neutral"
          variant="outline"
          size="sm"
          icon="i-lucide-arrow-right"
          aria-label="Próxima página"
          :disabled="page >= totalPages"
          @click="$emit('update:page', page + 1)"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    loading?: boolean
    empty?: string
    columns?: number
    page?: number
    totalPages?: number
    skeletonRows?: number
  }>(),
  {
    loading: false,
    empty: '',
    columns: 5,
    page: 1,
    totalPages: 1,
    skeletonRows: 5,
  },
)

defineEmits<{
  'update:page': [page: number]
}>()
</script>
