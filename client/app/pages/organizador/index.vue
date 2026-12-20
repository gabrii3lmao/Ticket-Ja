<template>
  <div>
    <PageHeader title="Meu painel" eyebrow="Organização">
      <UButton
        to="/organizador/eventos/novo"
        color="primary"
        icon="i-lucide-plus"
        label="Criar evento"
      />
      <UButton
        to="/organizador/locais/novo"
        color="neutral"
        variant="outline"
        icon="i-lucide-plus"
        label="Criar local"
      />
    </PageHeader>

    <div class="grid grid-cols-1 gap-px border-y border-ink bg-line sm:grid-cols-3">
      <NuxtLink
        to="/organizador/eventos"
        class="group bg-paper p-5 transition-colors hover:bg-surface sm:p-6"
      >
        <p class="mono-meta text-ink-500">Meus eventos</p>
        <p class="mt-3 font-mono text-4xl font-medium tabular-nums text-ink sm:text-5xl">
          {{ eventsData?.meta?.total ?? '—' }}
        </p>
        <p class="mono-meta mt-3 flex items-center gap-2 text-ink-500 transition-colors group-hover:text-ink">
          <UIcon name="i-lucide-calendar" class="size-3.5" aria-hidden="true" />
          Gerenciar eventos
        </p>
      </NuxtLink>

      <div class="bg-paper p-5 sm:p-6">
        <p class="mono-meta text-ink-500">Publicados</p>
        <p class="mt-3 font-mono text-4xl font-medium tabular-nums text-ink sm:text-5xl">
          {{ publishedCount }}
        </p>
        <p class="mono-meta mt-3 flex items-center gap-2 text-ink-500">
          <UIcon name="i-lucide-check-circle" class="size-3.5" aria-hidden="true" />
          Em cartaz
        </p>
      </div>

      <NuxtLink
        to="/organizador/locais"
        class="group bg-paper p-5 transition-colors hover:bg-surface sm:p-6"
      >
        <p class="mono-meta text-ink-500">Meus locais</p>
        <p class="mt-3 font-mono text-4xl font-medium tabular-nums text-ink sm:text-5xl">
          {{ venuesData?.meta?.total ?? '—' }}
        </p>
        <p class="mono-meta mt-3 flex items-center gap-2 text-ink-500 transition-colors group-hover:text-ink">
          <UIcon name="i-lucide-map-pin" class="size-3.5" aria-hidden="true" />
          Gerenciar locais
        </p>
      </NuxtLink>
    </div>

    <section class="mt-12 max-w-2xl border-t border-line pt-6">
      <p class="mono-meta text-ink-500">Próximo passo</p>
      <p class="mt-3 text-lg font-bold tracking-[-0.01em] text-ink">
        Publique um evento em três etapas.
      </p>
      <ol class="mt-5 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-3">
        <li class="bg-paper p-4">
          <span class="font-mono text-[11px] text-accent-500">01</span>
          <p class="mt-2 text-sm text-ink-600">Cadastre o local e os dados do evento.</p>
        </li>
        <li class="bg-paper p-4">
          <span class="font-mono text-[11px] text-accent-500">02</span>
          <p class="mt-2 text-sm text-ink-600">Crie ao menos uma categoria de ingresso.</p>
        </li>
        <li class="bg-paper p-4">
          <span class="font-mono text-[11px] text-accent-500">03</span>
          <p class="mt-2 text-sm text-ink-600">Publique e acompanhe os pedidos.</p>
        </li>
      </ol>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'organizer',
})

const eventsQuery = ref({ page: 1, limit: 100 })
const venuesQuery = ref({ page: 1, limit: 100 })

const { data: eventsData } = useAdminEventsQuery(eventsQuery)
const { data: venuesData } = useAdminVenuesQuery(venuesQuery)

const publishedCount = computed(() => {
  const events = eventsData.value?.data || []
  return events.filter((e: any) => e.status === 'PUBLISHED').length
})
</script>
