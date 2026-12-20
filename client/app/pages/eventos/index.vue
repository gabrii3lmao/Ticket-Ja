<template>
  <div>
    <section class="border-b border-line">
      <AppContainer>
        <div class="py-12 lg:py-16">
          <p class="mono-meta flex items-center gap-2 text-ink-500">
            <span class="size-2 bg-accent" aria-hidden="true" />
            Catálogo
          </p>
          <h1 class="display-l mt-5 text-ink">Eventos</h1>
          <p class="mt-4 max-w-xl text-base leading-relaxed text-ink-500">
            Encontre o evento perfeito para você. Busque por nome, filtre por cidade e ordene a programação.
          </p>
          <div class="mt-8 max-w-2xl">
            <SearchBar v-model="searchQuery" @search="resetPage" />
          </div>
        </div>
      </AppContainer>
    </section>

    <AppContainer>
      <div class="grid grid-cols-1 gap-10 py-10 lg:grid-cols-12 lg:gap-6 lg:py-14">
        <aside class="lg:col-span-3">
          <div class="sticky top-24 space-y-8">
            <div>
              <p class="mono-meta text-ink-500">Ordenar</p>
              <USelect
                v-model="sort"
                :items="sortOptions"
                size="lg"
                class="mt-3 w-full"
              />
            </div>

            <div class="border-t border-line pt-6">
              <UFormField label="Cidade" name="city">
                <UInput
                  v-model="city"
                  placeholder="Ex: São Paulo"
                  icon="i-lucide-map-pin"
                  size="lg"
                  class="w-full"
                />
              </UFormField>
            </div>

            <div class="border-t border-line pt-6">
              <p class="mono-meta text-ink-500">Resultados</p>
              <p class="mt-2 font-mono text-3xl font-medium tabular-nums text-ink">
                {{ String(data?.meta?.total ?? 0).padStart(2, '0') }}
              </p>
              <p class="mt-1 text-sm text-ink-500">eventos encontrados</p>
            </div>
          </div>
        </aside>

        <div class="lg:col-span-9">
          <EventGrid :events="data?.data" :is-loading="isLoading" />

          <div
            v-if="data?.meta && data.meta.totalPages > 1"
            class="mt-14 flex items-center justify-between border-t border-line pt-4"
          >
            <p class="mono-meta text-ink-500">
              Página {{ String(currentPage).padStart(2, '0') }} / {{ String(data.meta.totalPages).padStart(2, '0') }}
            </p>
            <div class="flex gap-2">
              <UButton
                color="neutral"
                variant="outline"
                size="sm"
                icon="i-lucide-arrow-left"
                aria-label="Página anterior"
                :disabled="currentPage <= 1"
                @click="currentPage--"
              />
              <UButton
                color="neutral"
                variant="outline"
                size="sm"
                icon="i-lucide-arrow-right"
                aria-label="Próxima página"
                :disabled="currentPage >= data.meta.totalPages"
                @click="currentPage++"
              />
            </div>
          </div>
        </div>
      </div>
    </AppContainer>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default',
})

const searchQuery = ref('')
const city = ref('')
const sort = ref<'date' | 'name' | 'recent'>('date')
const currentPage = ref(1)

const sortOptions = [
  { label: 'Data de início', value: 'date' },
  { label: 'Nome (A–Z)', value: 'name' },
  { label: 'Mais recentes', value: 'recent' },
]

const sortMap = {
  date: { sortBy: 'startDate', sortOrder: 'asc' },
  name: { sortBy: 'name', sortOrder: 'asc' },
  recent: { sortBy: 'createdAt', sortOrder: 'desc' },
} as const

const filters = computed(() => ({
  page: currentPage.value,
  limit: 12,
  ...sortMap[sort.value],
  ...(searchQuery.value ? { name: searchQuery.value } : {}),
  ...(city.value.trim() ? { city: city.value.trim() } : {}),
}))

const { data, isLoading } = useEventsQuery(filters)

function resetPage() {
  currentPage.value = 1
}

watch([city, sort], () => {
  currentPage.value = 1
})
</script>
