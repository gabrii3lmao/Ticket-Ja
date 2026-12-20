<template>
  <div>
    <AppContainer>
      <div class="mx-auto max-w-3xl py-14 lg:py-20">
        <div class="border-t border-ink pt-5">
          <p class="mono-meta flex items-center gap-2 text-ink-500">
            <span class="size-2 bg-accent" aria-hidden="true" />
            Pedido realizado
          </p>
          <h1 class="display-l mt-5 text-ink">
            Pedido<br />
            confirmado<span class="text-accent">.</span>
          </h1>
          <p class="mt-5 max-w-lg text-base leading-relaxed text-ink-500">
            Seu pedido foi recebido e está aguardando confirmação de pagamento.
          </p>
        </div>

        <section class="mt-12 border border-line bg-surface p-6 sm:p-8">
          <div class="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-5">
            <h2 class="mono-meta text-ink-500">Número do pedido</h2>
            <span class="mono-meta text-ink-500">PIX</span>
          </div>

          <p class="mt-5 break-all font-mono text-xl font-medium tracking-tight text-ink sm:text-3xl">
            {{ orderId }}
          </p>

          <dl class="mt-8 border-t border-line">
            <div v-if="order" class="flex items-baseline justify-between gap-4 border-b border-line py-4">
              <dt class="mono-meta text-ink-500">Total</dt>
              <dd class="font-mono text-lg font-medium tabular-nums text-ink">
                R$ {{ formatPrice(order.total) }}
              </dd>
            </div>
            <div class="flex items-center justify-between gap-4 py-4">
              <dt class="mono-meta text-ink-500">Status</dt>
              <dd><StatusBadge :status="payment?.status ?? 'PENDING'" :label="statusLabel" /></dd>
            </div>
          </dl>

          <div
            v-if="remainingLabel"
            class="mt-4 flex items-start gap-3 border-l-2 border-accent bg-accent-50 px-4 py-3"
          >
            <UIcon name="i-lucide-clock" class="mt-0.5 size-4 shrink-0 text-accent-500" aria-hidden="true" />
            <p class="text-sm leading-relaxed text-accent-700">
              Reserva expira em
              <strong class="font-mono font-medium tabular-nums">{{ remainingLabel }}</strong>.
              Conclua o pagamento antes do prazo.
            </p>
          </div>
        </section>

        <div class="mt-10 flex flex-col gap-3 sm:flex-row">
          <UButton to="/minha-conta/ingressos" color="primary" size="lg" label="Ver meus ingressos" />
          <UButton to="/" color="neutral" variant="outline" size="lg" label="Voltar para a home" />
        </div>
      </div>
    </AppContainer>
  </div>
</template>

<script setup lang="ts">
import { useCheckoutStore } from '~/stores/checkout'

definePageMeta({
  middleware: 'auth',
  layout: 'default',
})

const route = useRoute()
const checkoutStore = useCheckoutStore()

const orderId = computed(() => route.query.orderId as string)
const order = computed(() => checkoutStore.lastOrder?.order ?? null)
const payment = computed(() => checkoutStore.lastOrder?.payment ?? null)

const statusLabel = computed(() => {
  switch (payment.value?.status) {
    case 'APPROVED': return 'Pagamento aprovado'
    case 'REJECTED': return 'Pagamento rejeitado'
    default: return 'Pagamento pendente'
  }
})

const now = useNow({ interval: 1000 })

const remainingLabel = computed(() => {
  const reservedUntil = order.value?.reservedUntil
  if (!reservedUntil) return null

  const diff = new Date(reservedUntil).getTime() - now.value.getTime()
  if (diff <= 0) return null

  const totalSeconds = Math.floor(diff / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
})
</script>
