<template>
  <div>
    <PageHeader title="Pedidos" eyebrow="Administração" />

    <DataTable
      :loading="loading"
      :empty="'Nenhum pedido encontrado.'"
      :columns="5"
      :page="filters.page"
      :total-pages="totalPages"
      @update:page="filters.page = $event"
    >
      <template #toolbar>
        <USelect
          v-model="filters.status"
          :items="statusOptions"
          placeholder="Status"
          class="w-full sm:w-44"
        />
      </template>

      <template #head>
        <th>Pedido</th>
        <th>Valor</th>
        <th>Status</th>
        <th>Data</th>
        <th class="text-right">Ações</th>
      </template>

      <template #body>
        <tr v-for="order in orders" :key="order.id">
          <td class="font-mono text-sm font-medium text-ink">#{{ order.id.slice(0, 8) }}</td>
          <td class="font-mono text-sm text-ink-600">R$ {{ Number(order.total).toFixed(2).replace('.', ',') }}</td>
          <td><StatusBadge :status="order.status" /></td>
          <td class="font-mono text-xs text-ink-600">{{ formatDate(order.createdAt) }}</td>
          <td class="text-right">
            <UButton
              :to="`/admin/pedidos/${order.id}`"
              color="neutral"
              variant="ghost"
              size="xs"
              icon="i-lucide-eye"
              aria-label="Ver pedido"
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

const filters = ref({ page: 1, limit: 15, status: 'PENDING', sortBy: 'createdAt', sortOrder: 'desc' as const })

const { data, isLoading } = useAdminPaymentsQuery(filters)
const orders = computed(() => data.value?.data || [])
const totalPages = computed(() => data.value?.meta?.totalPages || 1)
const loading = computed(() => isLoading.value)

const statusOptions = [
  { label: 'Pendente', value: 'PENDING' },
  { label: 'Pago', value: 'PAID' },
  { label: 'Cancelado', value: 'CANCELED' },
]

watch(() => filters.value.status, () => { filters.value.page = 1 })
</script>
