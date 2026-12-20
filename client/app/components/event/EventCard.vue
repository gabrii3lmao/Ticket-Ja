<template>
  <NuxtLink :to="`/eventos/${event.id}`" class="group flex flex-col">
    <div
      class="relative overflow-hidden bg-ink-100"
      :class="featured ? 'aspect-[16/10]' : 'aspect-[4/5]'"
    >
      <img
        v-if="event.imageUrl"
        :src="event.imageUrl"
        :alt="event.name"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      <div v-else class="flex h-full items-center justify-center">
        <UIcon name="i-lucide-image" class="size-10 text-ink-300" aria-hidden="true" />
      </div>

      <span class="absolute left-0 top-0 bg-paper px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink">
        {{ formatDate(event.startDate, { day: '2-digit', month: 'short' }) }}
      </span>
      <span
        v-if="event.minimumAge"
        class="absolute right-0 top-0 bg-paper px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink"
      >
        {{ event.minimumAge }}+
      </span>
    </div>

    <div class="mt-4 flex flex-col gap-2">
      <p class="mono-meta text-ink-500">{{ formatDateTime(event.startDate) }}</p>
      <h3
        class="line-clamp-2 font-bold leading-[1.1] tracking-[-0.02em] text-ink decoration-accent decoration-2 underline-offset-4 group-hover:underline"
        :class="featured ? 'text-2xl sm:text-3xl' : 'text-lg'"
      >
        {{ event.name }}
      </h3>
      <p v-if="event.venue" class="flex items-center gap-1.5 text-sm text-ink-500">
        <UIcon name="i-lucide-map-pin" class="size-3.5 shrink-0" aria-hidden="true" />
        <span class="line-clamp-1">
          {{ event.venue.name }}{{ event.venue.city ? `, ${event.venue.city}` : '' }}
        </span>
      </p>
      <p v-if="event.categories?.length" class="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-600">
        A partir de <span class="font-medium text-ink">R$ {{ lowestPrice }}</span>
      </p>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Event } from '~/types/api'

const props = withDefaults(
  defineProps<{
    event: Event
    featured?: boolean
  }>(),
  { featured: false },
)

const lowestPrice = computed(() => {
  if (!props.event.categories?.length) return '0,00'
  const prices = props.event.categories.map((c) => Number.parseFloat(c.price))
  const min = Math.min(...prices)
  return min.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
})
</script>
