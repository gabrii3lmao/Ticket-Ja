<template>
  <div>
    <section class="border-b border-line">
      <AppContainer>
        <div class="grid grid-cols-1 gap-10 py-14 lg:grid-cols-12 lg:gap-6 lg:py-20">
          <div class="lg:col-span-8">
            <p class="mono-meta flex items-center gap-2 text-ink-500">
              <span class="size-2 bg-accent" aria-hidden="true" />
              Plataforma de ingressos · Brasil
            </p>
            <h1 class="display-xl mt-6 text-ink">
              Encontre<br />
              o seu próximo<br />
              evento<span class="text-accent">.</span>
            </h1>
            <p class="mt-8 max-w-lg text-base leading-relaxed text-ink-500 sm:text-lg">
              Shows, teatro, esportes, festas e muito mais. Compre seus ingressos de forma rápida e segura.
            </p>
          </div>

          <div class="flex flex-col justify-end gap-8 lg:col-span-4 lg:border-l lg:border-line lg:pl-8">
            <div>
              <p class="mono-meta text-ink-500">Em cartaz</p>
              <p class="mt-2 font-mono text-4xl font-medium tabular-nums text-ink sm:text-5xl">
                {{ eventCountLabel }}
              </p>
              <p class="mt-1 text-sm text-ink-500">eventos publicados</p>
            </div>
            <div class="border-t border-line pt-6">
              <p class="mono-meta text-ink-500">Próximo evento</p>
              <p v-if="nextEvent" class="mt-2 text-lg font-bold leading-tight tracking-[-0.01em] text-ink">
                {{ nextEvent.name }}
              </p>
              <p class="mt-2 font-mono text-xs text-ink-500">
                {{ nextEvent ? formatDateTime(nextEvent.startDate) : 'Nenhum evento agendado' }}
              </p>
            </div>
          </div>
        </div>

        <div class="border-t border-line py-6">
          <SearchBar v-model="searchQuery" @search="applySearch" />
        </div>
      </AppContainer>
    </section>

    <section>
      <AppContainer>
        <div class="py-16 lg:py-20">
          <SectionHeader
            index="01"
            eyebrow="Programação"
            title="Eventos em destaque"
            action-label="Ver todos"
            action-to="/eventos"
          />
          <div class="mt-10">
            <EventGrid :events="data?.data" :is-loading="isLoading" />
          </div>
        </div>
      </AppContainer>
    </section>

    <section class="bg-ink text-paper">
      <AppContainer>
        <div class="grid grid-cols-1 gap-8 py-16 lg:grid-cols-12 lg:items-end lg:py-20">
          <div class="lg:col-span-8">
            <p class="mono-meta text-accent-300">Para organizadores</p>
            <h2 class="display-m mt-4 text-paper">
              Sua próxima plateia<br class="hidden sm:block" />
              começa aqui.
            </h2>
            <p class="mt-4 max-w-md text-sm leading-relaxed text-ink-400">
              Publique seu evento, crie categorias de ingresso e acompanhe os pedidos em um só lugar.
            </p>
          </div>
          <div class="lg:col-span-4 lg:flex lg:justify-end">
            <UButton
              to="/minha-conta/organizador"
              color="primary"
              size="lg"
              label="Quero vender ingressos"
            />
          </div>
        </div>
      </AppContainer>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default',
})

const searchQuery = ref('')

const filters = computed(() => ({
  page: 1,
  limit: 12,
  sortBy: 'startDate' as const,
  sortOrder: 'asc' as const,
  ...(searchQuery.value ? { name: searchQuery.value } : {}),
}))

const { data, isLoading } = useEventsQuery(filters)

const eventCountLabel = computed(() => {
  const total = data.value?.meta?.total
  return total === undefined ? '—' : String(total).padStart(2, '0')
})

const nextEvent = computed(() => data.value?.data?.[0] ?? null)

function applySearch() {
  // triggers reactive filter update
}
</script>
