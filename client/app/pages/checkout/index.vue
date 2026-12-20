<template>
  <div>
    <section class="border-b border-line">
      <AppContainer>
        <div class="py-10 lg:py-14">
          <p class="mono-meta flex items-center gap-2 text-ink-500">
            <span class="size-2 bg-accent" aria-hidden="true" />
            Finalizar compra
          </p>
          <h1 class="display-l mt-5 text-ink">Checkout</h1>
          <p v-if="checkoutStore.eventName" class="mono-meta mt-4 text-ink-500">
            {{ checkoutStore.eventName }}
          </p>
        </div>
      </AppContainer>
    </section>

    <AppContainer>
      <div class="py-10 lg:py-14">
        <CheckoutSteps :steps="steps" :current-step="currentStep" />

        <div v-if="!checkoutStore.eventId" class="py-16">
          <EmptyState
            icon="i-lucide-shopping-cart"
            title="Nenhum ingresso selecionado"
            description="Volte à página do evento para selecionar seus ingressos."
            action-label="Ver eventos"
            action-to="/eventos"
          />
        </div>

        <div v-else class="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
          <div class="lg:col-span-7">
            <div v-if="currentStep === 0" class="border-t border-ink pt-5">
              <div class="flex items-baseline justify-between gap-4">
                <h2 class="text-xl font-bold tracking-[-0.01em] text-ink">Seus ingressos</h2>
                <span class="mono-meta text-ink-500">01 / 03</span>
              </div>
              <p v-if="checkoutStore.eventName" class="mt-1 text-sm text-ink-500">
                {{ checkoutStore.eventName }}
              </p>

              <div class="mt-6 border-y border-line">
                <div
                  v-for="item in selectedItems"
                  :key="item.categoryId"
                  class="flex items-center justify-between gap-4 border-b border-line py-4 last:border-b-0"
                >
                  <div class="min-w-0">
                    <p class="font-medium text-ink">{{ item.name }}</p>
                    <p class="mt-1 font-mono text-xs text-ink-500">
                      R$ {{ formatPrice(item.unitPrice) }} × {{ item.quantity }}
                    </p>
                  </div>
                  <span class="shrink-0 font-mono text-sm tabular-nums text-ink">
                    R$ {{ formatPrice(item.unitPrice * item.quantity) }}
                  </span>
                </div>
              </div>

              <UButton color="primary" size="lg" class="mt-6" label="Continuar" @click="currentStep = 1" />
            </div>

            <div v-if="currentStep === 1" class="border-t border-ink pt-5">
              <div class="flex items-baseline justify-between gap-4">
                <h2 class="text-xl font-bold tracking-[-0.01em] text-ink">Dados do comprador</h2>
                <span class="mono-meta text-ink-500">02 / 03</span>
              </div>
              <p class="mt-1 text-sm text-ink-500">
                Os ingressos serão emitidos para a conta autenticada.
              </p>

              <div class="mt-6 space-y-5">
                <UFormField label="Nome completo" name="buyerName">
                  <UInput :model-value="user?.name" readonly size="lg" class="w-full" />
                </UFormField>
                <UFormField label="E-mail" name="buyerEmail">
                  <UInput :model-value="user?.email" readonly size="lg" class="w-full" />
                </UFormField>
                <div class="flex flex-wrap gap-3 pt-2">
                  <UButton color="neutral" variant="outline" label="Voltar" @click="currentStep = 0" />
                  <UButton color="primary" size="lg" label="Continuar" @click="currentStep = 2" />
                </div>
              </div>
            </div>

            <div v-if="currentStep === 2" class="border-t border-ink pt-5">
              <div class="flex items-baseline justify-between gap-4">
                <h2 class="text-xl font-bold tracking-[-0.01em] text-ink">Confirmação</h2>
                <span class="mono-meta text-ink-500">03 / 03</span>
              </div>

              <dl class="mt-6 border-t border-line">
                <div class="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4">
                  <dt class="mono-meta text-ink-500">Comprador</dt>
                  <dd class="text-sm text-ink">{{ user?.name }}</dd>
                </div>
                <div class="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4">
                  <dt class="mono-meta text-ink-500">E-mail</dt>
                  <dd class="break-all text-sm text-ink">{{ user?.email }}</dd>
                </div>
                <div class="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4">
                  <dt class="mono-meta text-ink-500">Pagamento</dt>
                  <dd class="text-sm text-ink">PIX</dd>
                </div>
              </dl>

              <div class="mt-6">
                <UFormField label="Cupom de desconto" name="couponCode">
                  <UInput
                    placeholder="Cupons estarão disponíveis em breve"
                    size="lg"
                    class="w-full"
                    disabled
                  />
                </UFormField>
              </div>

              <div class="mt-6 flex flex-wrap gap-3">
                <UButton color="neutral" variant="outline" label="Voltar" @click="currentStep = 1" />
                <UButton
                  color="primary"
                  size="lg"
                  :loading="createOrder.isPending.value"
                  label="Finalizar compra"
                  @click="submitOrder"
                />
              </div>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="sticky top-24">
              <OrderSummary
                :items="summaryItems"
                :subtotal="checkoutStore.subtotal"
                :fee="checkoutStore.fee"
                :discount="checkoutStore.discount"
                :total="checkoutStore.total"
              />
            </div>
          </div>
        </div>
      </div>
    </AppContainer>
  </div>
</template>

<script setup lang="ts">
import { useCheckoutStore } from '~/stores/checkout'
import { useAuthStore } from '~/stores/auth'

definePageMeta({
  middleware: 'auth',
  layout: 'default',
})

const checkoutStore = useCheckoutStore()
const authStore = useAuthStore()
const router = useRouter()

const user = computed(() => authStore.user)

const currentStep = ref(0)
const idempotencyKey = ref(generateIdempotencyKey())

const steps = [
  { label: 'Ingressos' },
  { label: 'Dados' },
  { label: 'Confirmação' },
]

const selectedItems = computed(() => checkoutStore.items)

const summaryItems = computed(() =>
  checkoutStore.items.map((item) => ({
    ...item,
    subtotal: item.unitPrice * item.quantity,
  })),
)

const createOrder = useCreateOrderMutation()

function generateIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

async function submitOrder() {
  if (!checkoutStore.items.length) return

  try {
    const response = await createOrder.mutateAsync({
      data: {
        items: checkoutStore.items.map(({ categoryId, quantity }) => ({
          categoryId,
          quantity,
        })),
      },
      idempotencyKey: idempotencyKey.value,
    })

    checkoutStore.setLastOrder(response)
    checkoutStore.clear()
    idempotencyKey.value = generateIdempotencyKey()
    router.push(`/checkout/confirmacao?orderId=${response.order.id}`)
  } catch {
    // Error handled by the mutation toast
  }
}
</script>
