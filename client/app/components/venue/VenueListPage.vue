<template>
  <div>
    <PageHeader :title="title" eyebrow="Gestão">
      <UButton
        :to="`${basePath}/novo`"
        color="primary"
        icon="i-lucide-plus"
        label="Novo local"
      />
    </PageHeader>

    <DataTable
      :loading="loading"
      :empty="'Nenhum local encontrado.'"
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
        <UInput
          v-model="filters.city"
          placeholder="Cidade"
          class="w-full sm:w-44"
        />
      </template>

      <template #head>
        <th>Local</th>
        <th>Cidade</th>
        <th>UF</th>
        <th>Capacidade</th>
        <th class="text-right">Ações</th>
      </template>

      <template #body>
        <tr v-for="venue in venues" :key="venue.id">
          <td class="font-medium text-ink">{{ venue.name }}</td>
          <td class="text-ink-600">{{ venue.city || '—' }}</td>
          <td class="font-mono text-xs text-ink-600">{{ venue.state || '—' }}</td>
          <td class="font-mono text-xs tabular-nums text-ink-600">{{ venue.capacity.toLocaleString('pt-BR') }}</td>
          <td class="text-right">
            <UButton
              :to="`${basePath}/${venue.id}`"
              color="neutral"
              variant="ghost"
              size="xs"
              icon="i-lucide-pencil"
              aria-label="Editar local"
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

const filters = ref({ page: 1, limit: 15, name: '', city: '', sortBy: 'createdAt', sortOrder: 'desc' as const })

const { data, isLoading } = useAdminVenuesQuery(filters)
const venues = computed(() => data.value?.data || [])
const totalPages = computed(() => data.value?.meta?.totalPages || 1)
const loading = computed(() => isLoading.value)

watch(() => filters.value.name, () => { filters.value.page = 1 })
watch(() => filters.value.city, () => { filters.value.page = 1 })
</script>
