<template>
  <div>
    <SkeletonEventCard v-if="isLoading" />

    <div v-else-if="events?.length" class="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      <EventCard
        v-for="(event, index) in events"
        :key="event.id"
        :event="event"
        :featured="index === 0 && events.length > 3"
        :class="index === 0 && events.length > 3 ? 'sm:col-span-2' : ''"
      />
    </div>

    <EmptyState
      v-else
      icon="i-lucide-calendar-x"
      title="Nenhum evento encontrado"
      description="Tente buscar com outros filtros ou volte mais tarde."
    />
  </div>
</template>

<script setup lang="ts">
import type { Event } from '~/types/api'

defineProps<{
  events?: Event[]
  isLoading: boolean
}>()
</script>
