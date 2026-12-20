<template>
  <div class="flex min-h-screen bg-paper text-ink">
    <AdminSidebar />
    <div class="flex min-w-0 flex-1 flex-col">
      <header class="flex items-center gap-4 border-b border-line px-5 py-4 lg:hidden">
        <UButton
          icon="i-lucide-menu"
          color="neutral"
          variant="ghost"
          aria-label="Abrir menu"
          @click="mobileMenuOpen = true"
        />
        <NuxtLink to="/" class="flex items-center gap-2">
          <span class="flex size-7 items-center justify-center bg-ink font-mono text-[10px] font-medium text-paper">TJ</span>
          <span class="text-lg font-bold tracking-[-0.02em]">Ticket Já</span>
        </NuxtLink>
      </header>

      <main class="flex-1 overflow-y-auto px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
        <slot />
      </main>
    </div>

    <UModal v-model:open="mobileMenuOpen" title="Menu" :ui="{ content: 'sm:max-w-sm' }">
      <template #body>
        <nav class="space-y-1">
          <p class="mono-meta px-3 pb-2 text-ink-500">{{ isAdmin ? 'Administração' : 'Organização' }}</p>
          <NuxtLink
            v-for="(item, index) in visibleItems"
            :key="item.to"
            :to="item.to"
            class="flex items-center gap-3 px-3 py-3 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors"
            :class="isActive(item.to) ? 'bg-ink text-paper' : 'text-ink-600 hover:bg-ink-100'"
            @click="mobileMenuOpen = false"
          >
            <span class="text-[10px] opacity-60">{{ String(index + 1).padStart(2, '0') }}</span>
            <UIcon :name="item.icon" class="size-4" />
            {{ item.label }}
          </NuxtLink>
          <NuxtLink
            to="/"
            class="mt-4 flex items-center gap-3 border-t border-line px-3 pt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-600 transition-colors hover:text-ink"
            @click="mobileMenuOpen = false"
          >
            <UIcon name="i-lucide-arrow-left" class="size-4" />
            Voltar ao site
          </NuxtLink>
        </nav>
      </template>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

const route = useRoute()
const authStore = useAuthStore()
const mobileMenuOpen = ref(false)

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
