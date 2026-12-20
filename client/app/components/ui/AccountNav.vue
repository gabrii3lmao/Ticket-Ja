<template>
  <nav aria-label="Minha conta" class="mb-10 flex gap-6 overflow-x-auto border-b border-line scrollbar-none">
    <NuxtLink
      v-for="item in tabs"
      :key="item.to"
      :to="item.to"
      class="mono-meta shrink-0 border-b-2 pb-3 transition-colors"
      :class="
        isActive(item.to)
          ? 'border-accent text-ink'
          : 'border-transparent text-ink-500 hover:text-ink'
      "
    >
      {{ item.label }}
    </NuxtLink>
  </nav>
</template>

<script setup lang="ts">
const route = useRoute()

const tabs = [
  { to: '/minha-conta', label: 'Perfil' },
  { to: '/minha-conta/ingressos', label: 'Ingressos' },
  { to: '/minha-conta/pedidos', label: 'Pedidos' },
  { to: '/minha-conta/organizador', label: 'Organizador' },
]

function isActive(to: string): boolean {
  if (to === '/minha-conta') {
    return route.path === to
  }
  return route.path.startsWith(to)
}
</script>
