<template>
  <div>
    <PageHeader :title="isEdit ? 'Editar evento' : 'Novo evento'" eyebrow="Eventos">
      <UButton
        :to="basePath"
        color="neutral"
        variant="outline"
        icon="i-lucide-arrow-left"
        label="Voltar"
      />
    </PageHeader>

    <div v-if="isEdit && loading" class="max-w-3xl animate-pulse space-y-4">
      <div class="h-10 bg-ink-100" />
      <div class="h-10 bg-ink-100" />
      <div class="h-10 bg-ink-100" />
    </div>

    <div v-else-if="!isEdit || event" class="max-w-3xl space-y-12">
      <section>
        <h2 class="mono-meta text-ink-500">Informações do evento</h2>
        <div class="mt-4 border-t border-ink pt-6">
          <EventForm
            :initial-data="initialData"
            :venues="venues"
            :loading="isPending"
            :show-status="isEdit"
            :allowed-statuses="allowedStatuses"
            @submit="onSubmit"
            @cancel="navigateTo(basePath)"
          />
        </div>
      </section>

      <section v-if="isEdit && manageCategories">
        <div class="flex flex-wrap items-baseline justify-between gap-4">
          <h2 class="mono-meta text-ink-500">Categorias de ingresso</h2>
          <NuxtLink :to="`${basePath}/categorias/${eventId}`">
            <UButton color="primary" variant="outline" size="sm" label="Gerenciar categorias" />
          </NuxtLink>
        </div>

        <div v-if="event?.categories?.length" class="mt-4 border-t border-ink">
          <div
            v-for="cat in event.categories"
            :key="cat.id"
            class="flex flex-wrap items-baseline justify-between gap-2 border-b border-line py-4"
          >
            <span class="font-medium text-ink">{{ cat.name }}</span>
            <span class="font-mono text-xs text-ink-500">
              R$ {{ formatPrice(cat.price) }} · {{ cat.quantity }} ingressos
            </span>
          </div>
        </div>
        <p v-else class="mono-meta mt-4 border-t border-line pt-4 text-ink-500">
          Nenhuma categoria ainda.
        </p>
      </section>

      <section v-if="isEdit" class="border-t border-line pt-6">
        <UButton
          color="error"
          variant="outline"
          icon="i-lucide-trash"
          label="Excluir evento"
          :loading="isDeleting"
          @click="onDelete"
        />
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  basePath: string
  manageCategories?: boolean
}>()

const route = useRoute()
const eventId = computed(() => (route.params.id as string) || '')
const isEdit = computed(() => !!eventId.value)

const eventMutation = useEventFormMutation()
const { data: venuesData } = useVenuesQuery()
const venues = computed(() => venuesData.value?.data ?? [])

const { data: event, isLoading: loading } = useEventQuery(eventId)

const initialData = computed(() => {
  if (!event.value) return undefined
  return {
    name: event.value.name,
    description: event.value.description ?? undefined,
    startDate: event.value.startDate,
    endDate: event.value.endDate ?? undefined,
    artists: event.value.artists,
    minimumAge: event.value.minimumAge ?? null,
    imageUrl: event.value.imageUrl ?? null,
    venueId: event.value.venue?.id,
    status: event.value.status,
  }
})

const isPending = computed(() => eventMutation.isPending.value)
const isDeleting = ref(false)

const STATUS_TRANSITIONS: Record<string, string[]> = {
  DRAFT: ['DRAFT', 'PUBLISHED', 'CANCELED'],
  PUBLISHED: ['PUBLISHED', 'FINISHED', 'CANCELED'],
  FINISHED: ['FINISHED', 'CANCELED'],
  CANCELED: ['CANCELED'],
}

const allowedStatuses = computed(() => {
  const current = event.value?.status
  return current ? STATUS_TRANSITIONS[current] ?? [current] : undefined
})

async function onSubmit(data: Record<string, unknown>) {
  const { status, ...rest } = data
  try {
    if (isEdit.value) {
      await eventMutation.update(eventId.value, rest as any)
      if (status && status !== event.value?.status) {
        await eventMutation.updateStatus(eventId.value, status as string)
      }
      navigateTo(props.basePath)
    } else {
      const result = await eventMutation.create(rest as any)
      navigateTo(`${props.basePath}/categorias/${result.id}`)
    }
  } catch {
    // Errors are surfaced by the mutation toasts
  }
}

async function onDelete() {
  if (!confirm('Tem certeza que deseja excluir este evento?')) return
  isDeleting.value = true
  try {
    await eventMutation.remove(eventId.value)
    navigateTo(props.basePath)
  } finally {
    isDeleting.value = false
  }
}
</script>
