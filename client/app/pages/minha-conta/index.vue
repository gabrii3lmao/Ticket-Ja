<template>
  <div>
    <AppContainer>
      <div class="py-10 lg:py-14">
        <p class="mono-meta flex items-center gap-2 text-ink-500">
          <span class="size-2 bg-accent" aria-hidden="true" />
          Conta
        </p>
        <h1 class="display-l mt-5 text-ink">Minha conta<span class="text-accent">.</span></h1>

        <AccountNav class="mt-8" />

        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
          <section class="lg:col-span-7">
            <h2 class="mono-meta text-ink-500">Perfil</h2>
            <dl class="mt-4 border-t border-ink">
              <div class="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4 sm:grid-cols-[10rem_1fr]">
                <dt class="mono-meta text-ink-500">Nome</dt>
                <dd class="text-sm text-ink sm:text-base">{{ user?.name }}</dd>
              </div>
              <div class="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4 sm:grid-cols-[10rem_1fr]">
                <dt class="mono-meta text-ink-500">E-mail</dt>
                <dd class="break-all text-sm text-ink sm:text-base">{{ user?.email }}</dd>
              </div>
              <div class="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4 sm:grid-cols-[10rem_1fr]">
                <dt class="mono-meta text-ink-500">Tipo de conta</dt>
                <dd class="inline-flex items-center gap-2 text-sm text-ink sm:text-base">
                  <span class="size-1.5 bg-accent" aria-hidden="true" />
                  {{ roleLabel }}
                </dd>
              </div>
            </dl>
          </section>

          <section class="lg:col-span-5">
            <h2 class="mono-meta text-ink-500">Acesso rápido</h2>
            <div class="mt-4 border-t border-ink">
              <NuxtLink
                to="/minha-conta/ingressos"
                class="group flex items-center justify-between gap-4 border-b border-line py-5 transition-colors hover:bg-surface"
              >
                <div>
                  <p class="font-medium text-ink transition-colors group-hover:text-accent-500">Meus ingressos</p>
                  <p class="mt-1 text-sm text-ink-500">Visualize seus ingressos comprados</p>
                </div>
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="size-4 shrink-0 text-ink-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </NuxtLink>
              <NuxtLink
                to="/minha-conta/pedidos"
                class="group flex items-center justify-between gap-4 border-b border-line py-5 transition-colors hover:bg-surface"
              >
                <div>
                  <p class="font-medium text-ink transition-colors group-hover:text-accent-500">Meus pedidos</p>
                  <p class="mt-1 text-sm text-ink-500">Histórico de compras</p>
                </div>
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="size-4 shrink-0 text-ink-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </NuxtLink>
              <NuxtLink
                v-if="user?.role === 'BUYER'"
                to="/minha-conta/organizador"
                class="group flex items-center justify-between gap-4 border-b border-line py-5 transition-colors hover:bg-surface"
              >
                <div>
                  <p class="font-medium text-ink transition-colors group-hover:text-accent-500">Tornar-se organizador</p>
                  <p class="mt-1 text-sm text-ink-500">Publique eventos e venda ingressos</p>
                </div>
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="size-4 shrink-0 text-ink-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </NuxtLink>
            </div>
          </section>
        </div>
      </div>
    </AppContainer>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
  layout: 'default',
})

const { user } = useAuth()

const roleLabel = computed(() => {
  switch (user.value?.role) {
    case 'ADMIN': return 'Administrador'
    case 'ORGANIZER': return 'Organizador'
    default: return 'Comprador'
  }
})
</script>
