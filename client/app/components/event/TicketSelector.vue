<template>
  <div class="divide-y divide-line border-t border-line">
    <div v-for="category in categories" :key="category.id" class="py-5">
      <div class="flex items-start justify-between gap-4">
        <div class="min-w-0">
          <h4 class="font-semibold leading-tight text-ink">{{ category.name }}</h4>
          <p v-if="category.description" class="mt-1 text-sm leading-relaxed text-ink-500">
            {{ category.description }}
          </p>
          <p class="mt-2 font-mono text-sm font-medium text-ink">R$ {{ formatPrice(category.price) }}</p>
          <p class="mono-meta mt-1 text-ink-500">
            {{ availableQuantity(category) }} disponíveis
          </p>
        </div>

        <div class="flex shrink-0 items-center border border-line bg-surface">
          <button
            type="button"
            class="flex size-10 items-center justify-center text-ink transition-colors hover:bg-ink-100 disabled:cursor-not-allowed disabled:opacity-30"
            :disabled="getQuantity(category.id) <= 0"
            :aria-label="`Remover um ingresso ${category.name}`"
            @click="decrement(category.id)"
          >
            <UIcon name="i-lucide-minus" class="size-4" aria-hidden="true" />
          </button>
          <span class="flex h-10 w-11 items-center justify-center border-x border-line font-mono text-sm tabular-nums text-ink">
            {{ getQuantity(category.id) }}
          </span>
          <button
            type="button"
            class="flex size-10 items-center justify-center text-ink transition-colors hover:bg-ink-100 disabled:cursor-not-allowed disabled:opacity-30"
            :disabled="getQuantity(category.id) >= availableQuantity(category)"
            :aria-label="`Adicionar um ingresso ${category.name}`"
            @click="increment(category.id)"
          >
            <UIcon name="i-lucide-plus" class="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Category } from '~/types/api'
import type { TicketSelection } from '~/types/checkout'

const props = defineProps<{
  categories: Category[]
}>()

const selected = defineModel<TicketSelection[]>({ default: () => [] })

function getQuantity(categoryId: string): number {
  return selected.value.find((s) => s.categoryId === categoryId)?.quantity || 0
}

function availableQuantity(category: Category): number {
  return category.quantity
}

function increment(categoryId: string) {
  const existing = selected.value.find((s) => s.categoryId === categoryId)
  if (existing) {
    existing.quantity++
  } else {
    selected.value.push({ categoryId, quantity: 1 })
  }
}

function decrement(categoryId: string) {
  const existing = selected.value.find((s) => s.categoryId === categoryId)
  if (existing) {
    if (existing.quantity <= 1) {
      selected.value = selected.value.filter((s) => s.categoryId !== categoryId)
    } else {
      existing.quantity--
    }
  }
}
</script>
