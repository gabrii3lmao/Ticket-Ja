<template>
  <div>
    <PageHeader :title="title" eyebrow="Gestão">
      <UButton
        :to="`${basePath}/novo`"
        color="primary"
        icon="i-lucide-plus"
        label="Novo evento"
      />
    </PageHeader>

    <DataTable
      :loading="loading"
      :empty="'Nenhum evento encontrado.'"
      :columns="5"
      :page="filters.page"
      :total-pages="totalPages"
      @update:page="filters.page = $event"
    >
      <template #toolbar>
        <UInput
          v-model="filters.name"
          placeholder="Buscar por nome..."
          icon="i-lucide-search"
          class="w-full sm:w-72"
        />
        <USelect
          v-model="filters.status"
          :items="statusOptions"
          placeholder="Status"
          class="w-full sm:w-44"
        />
      </template>

      <template #head>
        <th>Evento</th>
        <th>Data</th>
        <th>Local</th>
        <th>Status</th>
        <th class="text-right">Ações</th>
      </template>

      <template #body>
        <tr v-for="event in events" :key="event.id">
          <td class="font-medium text-ink">{{ event.name }}</td>
          <td class="font-mono text-xs text-ink-600">{{ formatDate(event.startDate) }}</td>
          <td class="text-ink-600">{{ event.venue?.name || '—' }}</td>
          <td><StatusBadge :status="event.status" /></td>
          <td class="text-right">
            <UButton
              :to="`${basePath}/${event.id}`"
              color="neutral"
              variant="ghost"
              size="xs"
              icon="i-lucide-pencil"
              aria-label="Editar evento"
            />
          </td>
        </tr>
      </template>
    </DataTable>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  basePath: string
  showEmptyAction?: boolean
}>()

const filters = ref({ page: 1, limit: 15, name: '', status: 'ALL', sortBy: 'createdAt', sortOrder: 'desc' as const })
const queryFilters = computed(() => ({
  ...filters.value,
  status: filters.value.status === 'ALL' ? '' : filters.value.status,
}))

const { data, isLoading } = useAdminEventsQuery(queryFilters)
const events = computed(() => data.value?.data || [])
const totalPages = computed(() => data.value?.meta?.totalPages || 1)
const loading = computed(() => isLoading.value)

const statusOptions = [
  { label: 'Todos', value: 'ALL' },
  { label: 'Rascunho', value: 'DRAFT' },
  { label: 'Publicado', value: 'PUBLISHED' },
  { label: 'Finalizado', value: 'FINISHED' },
  { label: 'Cancelado', value: 'CANCELED' },
]

watch(() => filters.value.name, () => { filters.value.page = 1 })
watch(() => filters.value.status, () => { filters.value.page = 1 })
</script>
