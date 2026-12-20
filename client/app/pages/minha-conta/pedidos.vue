<template>
  <div>
    <AppContainer>
      <div class="py-10 lg:py-14">
        <p class="mono-meta flex items-center gap-2 text-ink-500">
          <span class="size-2 bg-accent" aria-hidden="true" />
          Conta
        </p>
        <h1 class="display-l mt-5 text-ink">Meus pedidos<span class="text-accent">.</span></h1>

        <AccountNav class="mt-8" />

        <div v-if="isLoading" class="border-t border-ink">
          <div v-for="n in 3" :key="n" class="animate-pulse space-y-3 border-b border-line py-6">
            <div class="h-5 w-48 bg-ink-100" />
            <div class="h-3 w-32 bg-ink-100" />
            <div class="h-3 w-40 bg-ink-100" />
          </div>
        </div>

        <div v-else-if="tickets?.data?.length" class="border-t border-ink">
          <div
            v-for="ticket in tickets.data"
            :key="ticket.id"
            class="grid grid-cols-1 gap-3 border-b border-line py-6 sm:grid-cols-[1fr_auto] sm:items-center"
          >
            <div>
              <h2 class="font-semibold text-ink">
                {{ ticket.event?.name || 'Evento' }}
              </h2>
              <p class="mono-meta mt-2 text-ink-500">Ingresso {{ ticket.code }}</p>
              <p class="mt-1 text-sm text-ink-500">
                Comprado em {{ formatDateTime(ticket.createdAt) }}
              </p>
            </div>
            <StatusBadge :status="ticket.status" />
          </div>
        </div>

        <EmptyState
          v-else
          icon="i-lucide-receipt"
          title="Nenhum pedido encontrado"
          description="Seu histórico de pedidos aparecerá aqui."
          action-label="Ver eventos"
          action-to="/eventos"
        />
      </div>
    </AppContainer>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
  layout: 'default',
})

const { data: tickets, isLoading } = useMyOrdersQuery()
</script>
