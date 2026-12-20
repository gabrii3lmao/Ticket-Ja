<template>
  <header class="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-sm">
    <div class="mx-auto flex h-[4.5rem] w-full max-w-[90rem] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
      <div class="flex items-center gap-8">
        <NuxtLink to="/" class="flex items-center gap-2.5" aria-label="Ticket Já — início">
          <span class="flex size-8 items-center justify-center bg-ink font-mono text-[11px] font-medium tracking-tight text-paper">TJ</span>
          <span class="text-lg font-bold tracking-[-0.02em] text-ink">Ticket Já</span>
        </NuxtLink>

        <nav class="hidden items-center gap-6 border-l border-line pl-6 md:flex" aria-label="Principal">
          <NuxtLink
            to="/eventos"
            class="mono-meta border-b-2 pb-0.5 transition-colors"
            :class="route.path.startsWith('/eventos') ? 'border-accent text-ink' : 'border-transparent text-ink-500 hover:text-ink'"
          >
            Eventos
          </NuxtLink>
          <NuxtLink
            v-if="user?.role === 'ADMIN'"
            to="/admin"
            class="mono-meta border-b-2 pb-0.5 transition-colors"
            :class="route.path.startsWith('/admin') ? 'border-accent text-ink' : 'border-transparent text-ink-500 hover:text-ink'"
          >
            Admin
          </NuxtLink>
          <NuxtLink
            v-else-if="user?.role === 'ORGANIZER'"
            to="/organizador"
            class="mono-meta border-b-2 pb-0.5 transition-colors"
            :class="route.path.startsWith('/organizador') ? 'border-accent text-ink' : 'border-transparent text-ink-500 hover:text-ink'"
          >
            Organizador
          </NuxtLink>
        </nav>
      </div>

      <div class="flex items-center gap-2">
        <template v-if="isAuthenticated">
          <UDropdownMenu :items="userMenuItems" :ui="{ content: 'w-56' }">
            <button
              type="button"
              class="hidden items-center gap-2 border border-line px-3 py-2 text-sm font-medium text-ink transition-colors hover:border-ink sm:flex"
            >
              <UIcon name="i-lucide-user" class="size-4" aria-hidden="true" />
              <span class="max-w-32 truncate">{{ user?.name }}</span>
              <UIcon name="i-lucide-chevron-down" class="size-3.5 text-ink-500" aria-hidden="true" />
            </button>
            <UButton
              color="neutral"
              variant="ghost"
              icon="i-lucide-user"
              class="sm:hidden"
              aria-label="Minha conta"
            />
          </UDropdownMenu>
        </template>
        <template v-else>
          <NuxtLink
            to="/login"
            class="mono-meta hidden px-3 py-2 text-ink-600 transition-colors hover:text-ink sm:inline-flex"
          >
            Entrar
          </NuxtLink>
          <UButton
            to="/cadastro"
            color="primary"
            label="Cadastrar"
            class="hidden sm:flex"
          />
          <UButton
            to="/login"
            icon="i-lucide-user"
            color="primary"
            variant="ghost"
            class="sm:hidden"
            aria-label="Entrar"
          />
        </template>

        <UButton
          icon="i-lucide-menu"
          variant="ghost"
          color="neutral"
          class="md:hidden"
          aria-label="Abrir menu"
          @click="mobileMenuOpen = true"
        />
      </div>
    </div>

    <UModal v-model:open="mobileMenuOpen" title="Menu" :ui="{ content: 'sm:max-w-sm' }">
      <template #body>
        <nav class="flex flex-col" aria-label="Menu móvel">
          <NuxtLink
            to="/eventos"
            class="flex items-center gap-3 border-b border-line py-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink"
            @click="mobileMenuOpen = false"
          >
            <span class="text-ink-400">01</span>
            <UIcon name="i-lucide-calendar" class="size-4" />
            Eventos
          </NuxtLink>
          <template v-if="isAuthenticated">
            <NuxtLink
              to="/minha-conta"
              class="flex items-center gap-3 border-b border-line py-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink"
              @click="mobileMenuOpen = false"
            >
              <span class="text-ink-400">02</span>
              <UIcon name="i-lucide-user" class="size-4" />
              Minha Conta
            </NuxtLink>
            <NuxtLink
              to="/minha-conta/ingressos"
              class="flex items-center gap-3 border-b border-line py-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink"
              @click="mobileMenuOpen = false"
            >
              <span class="text-ink-400">03</span>
              <UIcon name="i-lucide-ticket" class="size-4" />
              Meus Ingressos
            </NuxtLink>
            <NuxtLink
              v-if="user?.role === 'ADMIN'"
              to="/admin"
              class="flex items-center gap-3 border-b border-line py-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink"
              @click="mobileMenuOpen = false"
            >
              <span class="text-ink-400">04</span>
              <UIcon name="i-lucide-shield" class="size-4" />
              Painel Admin
            </NuxtLink>
            <NuxtLink
              v-if="user?.role === 'ORGANIZER'"
              to="/organizador"
              class="flex items-center gap-3 border-b border-line py-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink"
              @click="mobileMenuOpen = false"
            >
              <span class="text-ink-400">04</span>
              <UIcon name="i-lucide-calendar" class="size-4" />
              Painel Organizador
            </NuxtLink>
            <NuxtLink
              v-if="user?.role === 'BUYER'"
              to="/minha-conta/organizador"
              class="flex items-center gap-3 border-b border-line py-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink"
              @click="mobileMenuOpen = false"
            >
              <span class="text-ink-400">04</span>
              <UIcon name="i-lucide-briefcase" class="size-4" />
              Tornar Organizador
            </NuxtLink>
            <button
              type="button"
              class="mt-4 flex items-center gap-2 self-start font-mono text-[11px] uppercase tracking-[0.12em] text-accent-500"
              @click="handleLogout"
            >
              <UIcon name="i-lucide-log-out" class="size-4" />
              Sair
            </button>
          </template>
          <template v-else>
            <NuxtLink
              to="/login"
              class="flex items-center gap-3 border-b border-line py-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink"
              @click="mobileMenuOpen = false"
            >
              <span class="text-ink-400">02</span>
              <UIcon name="i-lucide-log-in" class="size-4" />
              Entrar
            </NuxtLink>
            <NuxtLink
              to="/cadastro"
              class="flex items-center gap-3 py-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink"
              @click="mobileMenuOpen = false"
            >
              <span class="text-ink-400">03</span>
              <UIcon name="i-lucide-user-plus" class="size-4" />
              Cadastrar
            </NuxtLink>
          </template>
        </nav>
      </template>
    </UModal>
  </header>
</template>

<script setup lang="ts">
const route = useRoute()
const { user, isAuthenticated, logout } = useAuth()
const mobileMenuOpen = ref(false)

const userMenuItems = computed(() => {
  const items = [
    [
      { label: 'Minha Conta', icon: 'i-lucide-user', to: '/minha-conta' },
      { label: 'Meus Ingressos', icon: 'i-lucide-ticket', to: '/minha-conta/ingressos' },
      { label: 'Meus Pedidos', icon: 'i-lucide-receipt', to: '/minha-conta/pedidos' },
    ],
  ]

  if (user.value?.role === 'ADMIN') {
    items[0].push({ label: 'Painel Admin', icon: 'i-lucide-shield', to: '/admin' })
  } else if (user.value?.role === 'ORGANIZER') {
    items[0].push({ label: 'Painel Organizador', icon: 'i-lucide-calendar', to: '/organizador' })
  } else {
    items[0].push({ label: 'Tornar Organizador', icon: 'i-lucide-briefcase', to: '/minha-conta/organizador' })
  }

  items.push([{ label: 'Sair', icon: 'i-lucide-log-out', onClick: () => logout() }])

  return items
})

function handleLogout() {
  mobileMenuOpen.value = false
  logout()
}
</script>
