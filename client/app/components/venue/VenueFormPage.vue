<template>
  <div>
    <PageHeader :title="isEdit ? 'Editar local' : 'Novo local'" eyebrow="Locais">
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

    <div v-else-if="!isEdit || venue" class="max-w-3xl space-y-12">
      <section>
        <h2 class="mono-meta text-ink-500">Informações do local</h2>
        <div class="mt-4 border-t border-ink pt-6">
          <VenueForm
            :initial-data="isEdit ? venue : undefined"
            :loading="isPending"
            @submit="onSubmit"
            @cancel="navigateTo(basePath)"
          />
        </div>
      </section>

      <section v-if="isEdit" class="border-t border-line pt-6">
        <UButton
          color="error"
          variant="outline"
          icon="i-lucide-trash"
          label="Excluir local"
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
}>()

const route = useRoute()
const venueId = computed(() => (route.params.id as string) || '')
const isEdit = computed(() => !!venueId.value)

const venueMutation = useVenueFormMutation()
const { data: venue, isLoading: loading } = useVenueQuery(venueId)

const isPending = computed(() => venueMutation.isPending.value)
const isDeleting = ref(false)

async function onSubmit(data: Record<string, unknown>) {
  if (isEdit.value) {
    await venueMutation.update(venueId.value, data as any)
  } else {
    await venueMutation.create(data as any)
  }
  navigateTo(props.basePath)
}

async function onDelete() {
  if (!confirm('Tem certeza que deseja excluir este local?')) return
  isDeleting.value = true
  try {
    await venueMutation.remove(venueId.value)
    navigateTo(props.basePath)
  } finally {
    isDeleting.value = false
  }
}
</script>
