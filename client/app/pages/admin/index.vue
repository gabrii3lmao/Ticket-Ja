<template>
  <div>
    <PageHeader title="Dashboard" eyebrow="Administração" />

    <div class="grid grid-cols-2 gap-px border-y border-ink bg-line lg:grid-cols-4">
      <NuxtLink
        v-for="card in cards"
        :key="card.label"
        :to="card.to"
        class="group bg-paper p-5 transition-colors hover:bg-surface sm:p-6"
      >
        <p class="mono-meta text-ink-500">{{ card.label }}</p>
        <p class="mt-3 font-mono text-4xl font-medium tabular-nums text-ink sm:text-5xl">
          {{ card.value }}
        </p>
        <p class="mono-meta mt-3 flex items-center gap-2 text-ink-500 transition-colors group-hover:text-ink">
          <UIcon :name="card.icon" class="size-3.5" aria-hidden="true" />
          {{ card.hint }}
        </p>
      </NuxtLink>
    </div>

    <div class="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-6">
      <section>
        <div class="flex items-baseline justify-between gap-4 border-b border-ink pb-3">
          <h2 class="text-lg font-bold tracking-[-0.01em] text-ink">Candidaturas pendentes</h2>
          <NuxtLink
            to="/admin/organizadores"
            class="mono-meta text-ink-500 transition-colors hover:text-ink"
          >
            Ver todas
          </NuxtLink>
        </div>

        <p v-if="pendingApps.length === 0" class="mono-meta py-6 text-ink-500">
          Nenhuma candidatura pendente.
        </p>
        <div v-else>
          <NuxtLink
            v-for="app in pendingApps"
            :key="app.id"
            :to="`/admin/organizadores/${app.id}`"
            class="group flex items-center justify-between gap-4 border-b border-line py-4 transition-colors hover:bg-surface"
          >
            <div class="min-w-0">
              <p class="truncate font-medium text-ink transition-colors group-hover:text-accent-500">
                {{ app.legalName }}
              </p>
              <p class="mt-1 text-sm text-ink-500">{{ app.user.name }}</p>
            </div>
            <StatusBadge status="PENDING" />
          </NuxtLink>
        </div>
      </section>

      <section>
        <div class="flex items-baseline justify-between gap-4 border-b border-ink pb-3">
          <h2 class="text-lg font-bold tracking-[-0.01em] text-ink">Pedidos pendentes</h2>
          <NuxtLink
            to="/admin/pedidos"
            class="mono-meta text-ink-500 transition-colors hover:text-ink"
          >
            Ver todos
          </NuxtLink>
        </div>

        <p v-if="pendingPayments.length === 0" class="mono-meta py-6 text-ink-500">
          Nenhum pedido pendente.
        </p>
        <div v-else>
          <NuxtLink
            v-for="order in pendingPayments"
            :key="order.id"
            :to="`/admin/pedidos/${order.id}`"
            class="group flex items-center justify-between gap-4 border-b border-line py-4 transition-colors hover:bg-surface"
          >
            <div class="min-w-0">
              <p class="font-mono text-sm font-medium text-ink transition-colors group-hover:text-accent-500">
                #{{ order.id.slice(0, 8) }}
              </p>
              <p class="mt-1 font-mono text-xs text-ink-500">
                R$ {{ Number(order.total).toFixed(2).replace('.', ',') }}
              </p>
            </div>
            <StatusBadge status="PENDING" />
          </NuxtLink>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'admin',
})

const eventsQuery = ref({ page: 1, limit: 100 })
const appsQuery = ref({ page: 1, limit: 5, status: 'PENDING' })
const paymentsQuery = ref({ page: 1, limit: 5, status: 'PENDING' })
const venuesQuery = ref({ page: 1, limit: 1 })

const { data: eventsData } = useAdminEventsQuery(eventsQuery)
const { data: appsData } = useAdminApplicationsQuery(appsQuery)
const { data: paymentsData } = useAdminPaymentsQuery(paymentsQuery)
const { data: venuesData } = useAdminVenuesQuery(venuesQuery)

const cards = computed(() => [
  { label: 'Eventos', value: eventsData.value?.meta?.total ?? '—', icon: 'i-lucide-calendar', hint: 'Gerenciar eventos', to: '/admin/eventos' },
  { label: 'Candidaturas pendentes', value: appsData.value?.meta?.total ?? '—', icon: 'i-lucide-users', hint: 'Revisar organizadores', to: '/admin/organizadores' },
  { label: 'Pedidos pendentes', value: paymentsData.value?.meta?.total ?? '—', icon: 'i-lucide-credit-card', hint: 'Confirmar pagamentos', to: '/admin/pedidos' },
  { label: 'Locais', value: venuesData.value?.meta?.total ?? '—', icon: 'i-lucide-map-pin', hint: 'Gerenciar locais', to: '/admin/locais' },
])

const pendingApps = computed(() => appsData.value?.data || [])
const pendingPayments = computed(() => paymentsData.value?.data || [])
</script>
