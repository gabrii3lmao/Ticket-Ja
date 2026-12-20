<template>
  <div>
    <AppContainer>
      <div class="py-10 lg:py-14">
        <p class="mono-meta flex items-center gap-2 text-ink-500">
          <span class="size-2 bg-accent" aria-hidden="true" />
          Conta
        </p>
        <h1 class="display-l mt-5 text-ink">Meus ingressos<span class="text-accent">.</span></h1>

        <AccountNav class="mt-8" />

        <div v-if="isLoading" class="space-y-6">
          <div v-for="n in 2" :key="n" class="animate-pulse border border-line p-6">
            <div class="flex gap-6">
              <div class="size-44 bg-ink-100" />
              <div class="flex-1 space-y-3">
                <div class="h-3 w-32 bg-ink-100" />
                <div class="h-6 w-2/3 bg-ink-100" />
                <div class="h-3 w-1/2 bg-ink-100" />
              </div>
            </div>
          </div>
        </div>

        <div v-else-if="tickets?.data?.length" class="space-y-6">
          <TicketStub v-for="ticket in tickets.data" :key="ticket.id">
            <template #qr>
              <QrCodeTicket :code="ticket.code" />
            </template>

            <p class="mono-meta text-ink-500">
              {{ ticket.event ? formatDateTime(ticket.event.startDate, { month: 'long' }) : 'Ingresso' }}
            </p>
            <h2 class="text-xl font-bold leading-tight tracking-[-0.02em] text-ink sm:text-2xl">
              {{ ticket.event?.name || 'Evento' }}
            </h2>
            <p v-if="ticket.event?.venue" class="flex items-center gap-1.5 text-sm text-ink-500">
              <UIcon name="i-lucide-map-pin" class="size-3.5 shrink-0" aria-hidden="true" />
              {{ ticket.event.venue.name }}{{ ticket.event.venue.city ? `, ${ticket.event.venue.city}` : '' }}
            </p>

            <div class="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <StatusBadge :status="ticket.status" />
              <span class="font-mono text-[11px] text-ink-500">{{ ticket.code }}</span>
            </div>
          </TicketStub>
        </div>

        <EmptyState
          v-else
          icon="i-lucide-ticket"
          title="Nenhum ingresso encontrado"
          description="Quando você comprar ingressos, eles aparecerão aqui."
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

const { data: tickets, isLoading } = useMyTicketsQuery()
</script>
