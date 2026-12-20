<template>
  <div>
    <AppContainer>
      <div v-if="isLoading" class="animate-pulse py-10">
        <div class="h-3 w-32 bg-ink-100" />
        <div class="mt-6 h-12 w-2/3 bg-ink-100" />
        <div class="mt-8 aspect-[16/10] bg-ink-100" />
        <div class="mt-6 h-4 w-1/2 bg-ink-100" />
      </div>

      <template v-else-if="event">
        <div class="py-6">
          <NuxtLink
            to="/eventos"
            class="mono-meta inline-flex items-center gap-2 text-ink-500 transition-colors hover:text-ink"
          >
            <UIcon name="i-lucide-arrow-left" class="size-3.5" aria-hidden="true" />
            Voltar para eventos
          </NuxtLink>
        </div>

        <header class="border-t border-ink pb-8 pt-5">
          <div class="flex flex-wrap items-center gap-3">
            <StatusBadge :status="event.status" :label="statusLabel" />
            <span v-if="event.minimumAge" class="mono-meta text-ink-500">
              {{ event.minimumAge }}+ anos
            </span>
          </div>
          <h1 class="display-l mt-5 max-w-5xl text-ink">{{ event.name }}</h1>
          <p v-if="event.artists?.length" class="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-ink-500">
            {{ event.artists.join(' / ') }}
          </p>
        </header>

        <div class="grid grid-cols-1 gap-10 pb-16 lg:grid-cols-12 lg:gap-6">
          <div class="lg:col-span-7">
            <div class="aspect-[16/10] overflow-hidden bg-ink-100">
              <img
                v-if="event.imageUrl"
                :src="event.imageUrl"
                :alt="event.name"
                class="h-full w-full object-cover"
              />
              <div v-else class="flex h-full items-center justify-center">
                <UIcon name="i-lucide-image" class="size-12 text-ink-300" aria-hidden="true" />
              </div>
            </div>

            <dl class="mt-8 border-t border-line">
              <div class="grid grid-cols-[6rem_1fr] gap-4 border-b border-line py-4 sm:grid-cols-[8rem_1fr]">
                <dt class="mono-meta text-ink-500">Data</dt>
                <dd class="text-sm text-ink sm:text-base">
                  {{ formatDateTime(event.startDate, { month: 'long' }) }}
                  <span v-if="event.endDate" class="block text-ink-500">
                    até {{ formatDateTime(event.endDate, { month: 'long' }) }}
                  </span>
                </dd>
              </div>
              <div v-if="event.venue" class="grid grid-cols-[6rem_1fr] gap-4 border-b border-line py-4 sm:grid-cols-[8rem_1fr]">
                <dt class="mono-meta text-ink-500">Local</dt>
                <dd class="text-sm text-ink sm:text-base">
                  {{ event.venue.name }}
                  <span class="mt-1 block text-ink-500">
                    {{ [event.venue.street, event.venue.number, event.venue.district, event.venue.city, event.venue.state]
                      .filter(Boolean)
                      .join(', ') }}
                  </span>
                </dd>
              </div>
            </dl>

            <div v-if="event.description" class="mt-10">
              <h2 class="mono-meta text-ink-500">Sobre o evento</h2>
              <p class="mt-4 max-w-2xl whitespace-pre-line text-base leading-relaxed text-ink-700">
                {{ event.description }}
              </p>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="sticky top-24 border border-line bg-surface p-6">
              <div class="flex items-baseline justify-between gap-4">
                <h2 class="text-xl font-bold tracking-[-0.01em] text-ink">Ingressos</h2>
                <span v-if="categories?.data?.length" class="mono-meta text-ink-500">
                  {{ categories.data.length }} categorias
                </span>
              </div>

              <div v-if="categories?.data?.length" class="mt-5">
                <TicketSelector v-model="selectedTickets" :categories="categories.data" />
                <UButton
                  color="primary"
                  size="lg"
                  block
                  class="mt-6"
                  :disabled="!selectedTickets.length"
                  label="Comprar ingressos"
                  @click="goToCheckout"
                />
                <p v-if="selectedTickets.length" class="mono-meta mt-3 text-center text-ink-500">
                  {{ selectedCount }} {{ selectedCount === 1 ? 'ingresso selecionado' : 'ingressos selecionados' }}
                </p>
              </div>
              <p v-else class="mt-5 border-t border-line pt-5 text-sm text-ink-500">
                Nenhum ingresso disponível no momento.
              </p>
            </div>
          </div>
        </div>
      </template>

      <div v-else class="py-8">
        <EmptyState
          icon="i-lucide-calendar-x"
          title="Evento não encontrado"
          description="Este evento pode ter sido removido ou não existe."
          action-label="Ver eventos"
          action-to="/eventos"
        />
      </div>
    </AppContainer>
  </div>
</template>

<script setup lang="ts">
import type { TicketSelection } from '~/types/checkout'
import { useCheckoutStore, type CheckoutItem } from '~/stores/checkout'

definePageMeta({
  layout: 'default',
})

const route = useRoute()
const router = useRouter()

const eventId = computed(() => route.params.id as string)

const { data: event, isLoading } = useEventQuery(eventId)
const { data: categories } = useEventCategoriesQuery(eventId)

const selectedTickets = ref<TicketSelection[]>([])

const selectedCount = computed(() =>
  selectedTickets.value.reduce((sum, selection) => sum + selection.quantity, 0),
)

const statusLabel = computed(() => {
  switch (event.value?.status) {
    case 'PUBLISHED': return 'Ingressos à venda'
    case 'FINISHED': return 'Encerrado'
    case 'CANCELED': return 'Cancelado'
    case 'DRAFT': return 'Em breve'
    default: return event.value?.status
  }
})

function goToCheckout() {
  const checkoutStore = useCheckoutStore()
  const categoriesList = categories.value?.data ?? []

  const items = selectedTickets.value
    .map((selection) => {
      const category = categoriesList.find((c) => c.id === selection.categoryId)
      if (!category) return null
      return {
        categoryId: category.id,
        name: category.name,
        unitPrice: Number.parseFloat(category.price),
        quantity: selection.quantity,
      }
    })
    .filter((item): item is CheckoutItem => item !== null)

  checkoutStore.setEvent(eventId.value, event.value?.name ?? null)
  checkoutStore.setItems(items)
  router.push('/checkout')
}
</script>
