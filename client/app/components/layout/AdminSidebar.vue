<template>
  <aside class="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-line bg-paper lg:flex">
    <div class="border-b border-line px-6 py-5">
      <NuxtLink to="/" class="flex items-center gap-2.5" aria-label="Ticket Já — início">
        <span class="flex size-8 items-center justify-center bg-ink font-mono text-[11px] font-medium text-paper">TJ</span>
        <span class="text-base font-bold tracking-[-0.02em] text-ink">Ticket Já</span>
      </NuxtLink>
      <p class="mono-meta mt-4 flex items-center gap-2 text-ink-500">
        <span class="size-1.5 bg-accent" aria-hidden="true" />
        {{ isAdmin ? 'Administração' : 'Organização' }}
      </p>
    </div>

    <nav class="flex-1 overflow-y-auto py-6" aria-label="Navegação do painel">
      <NuxtLink
        v-for="(item, index) in visibleItems"
        :key="item.to"
        :to="item.to"
        class="flex items-center gap-3 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors"
        :class="isActive(item.to) ? 'bg-ink text-paper' : 'text-ink-600 hover:bg-ink-100 hover:text-ink'"
      >
        <span class="text-[10px] opacity-60">{{ String(index + 1).padStart(2, '0') }}</span>
        <UIcon :name="item.icon" class="size-4" aria-hidden="true" />
        {{ item.label }}
      </NuxtLink>
    </nav>

    <div class="border-t border-line px-6 py-5">
      <NuxtLink
        to="/"
        class="mono-meta flex items-center gap-2 text-ink-600 transition-colors hover:text-ink"
      >
        <UIcon name="i-lucide-arrow-left" class="size-4" aria-hidden="true" />
        Voltar ao site
      </NuxtLink>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

const route = useRoute()
const authStore = useAuthStore()

const isAdmin = computed(() => authStore.user?.role === 'ADMIN')

interface NavItem {
  to: string
  label: string
  icon: string
  adminOnly?: boolean
}

const items: NavItem[] = [
  { to: '/admin', label: 'Dashboard', icon: 'i-lucide-layout-dashboard', adminOnly: true },
  { to: '/admin/eventos', label: 'Eventos', icon: 'i-lucide-calendar', adminOnly: true },
  { to: '/admin/organizadores', label: 'Organizadores', icon: 'i-lucide-users', adminOnly: true },
  { to: '/admin/pedidos', label: 'Pedidos', icon: 'i-lucide-credit-card', adminOnly: true },
  { to: '/admin/locais', label: 'Locais', icon: 'i-lucide-map-pin', adminOnly: true },
  { to: '/organizador', label: 'Dashboard', icon: 'i-lucide-layout-dashboard', adminOnly: false },
  { to: '/organizador/eventos', label: 'Meus Eventos', icon: 'i-lucide-calendar', adminOnly: false },
  { to: '/organizador/locais', label: 'Meus Locais', icon: 'i-lucide-map-pin', adminOnly: false },
]

const visibleItems = computed(() => {
  if (isAdmin.value) {
    return items.filter(i => i.adminOnly)
  }
  return items.filter(i => !i.adminOnly)
})

function isActive(to: string): boolean {
  if (to === '/admin' || to === '/organizador') {
    return route.path === to
  }
  return route.path.startsWith(to)
}
</script>
