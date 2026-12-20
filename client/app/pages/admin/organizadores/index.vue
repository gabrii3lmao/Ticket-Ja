<template>
  <div>
    <PageHeader title="Organizadores" eyebrow="Administração" />

    <DataTable
      :loading="loading"
      :empty="'Nenhuma candidatura encontrada.'"
      :columns="5"
      :page="filters.page"
      :total-pages="totalPages"
      @update:page="filters.page = $event"
    >
      <template #toolbar>
        <UInput
          v-model="filters.legalName"
          placeholder="Buscar por razão social..."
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
        <th>Razão social</th>
        <th>Solicitante</th>
        <th>Documento</th>
        <th>Status</th>
        <th class="text-right">Ações</th>
      </template>

      <template #body>
        <tr v-for="app in applications" :key="app.id">
          <td class="font-medium text-ink">{{ app.legalName }}</td>
          <td class="text-ink-600">{{ app.user.name }}</td>
          <td class="font-mono text-xs text-ink-600">{{ app.document }}</td>
          <td><StatusBadge :status="app.status" /></td>
          <td class="text-right">
            <UButton
              :to="`/admin/organizadores/${app.id}`"
              color="neutral"
              variant="ghost"
              size="xs"
              icon="i-lucide-eye"
              aria-label="Revisar candidatura"
            />
          </td>
        </tr>
      </template>
    </DataTable>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'admin',
})

const filters = ref({ page: 1, limit: 15, legalName: '', status: 'ALL', sortBy: 'createdAt', sortOrder: 'desc' as const })
const queryFilters = computed(() => ({
  ...filters.value,
  status: filters.value.status === 'ALL' ? '' : filters.value.status,
}))

const { data, isLoading } = useAdminApplicationsQuery(queryFilters)
const applications = computed(() => data.value?.data || [])
const totalPages = computed(() => data.value?.meta?.totalPages || 1)
const loading = computed(() => isLoading.value)

const statusOptions = [
  { label: 'Todos', value: 'ALL' },
  { label: 'Pendente', value: 'PENDING' },
  { label: 'Aprovado', value: 'APPROVED' },
  { label: 'Rejeitado', value: 'REJECTED' },
]

watch(() => filters.value.legalName, () => { filters.value.page = 1 })
watch(() => filters.value.status, () => { filters.value.page = 1 })
</script>
