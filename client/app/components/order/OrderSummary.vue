<template>
  <div class="border border-line bg-surface p-6">
    <h3 class="mono-meta text-ink-500">Resumo do pedido</h3>

    <ul class="mt-4 border-t border-line">
      <li
        v-for="item in items"
        :key="item.categoryId"
        class="flex items-baseline justify-between gap-4 border-b border-line py-3 text-sm"
      >
        <span class="min-w-0 text-ink-600">
          {{ item.name }}
          <span class="font-mono text-xs text-ink-500">× {{ item.quantity }}</span>
        </span>
        <span class="shrink-0 font-mono tabular-nums text-ink">R$ {{ formatPrice(item.subtotal) }}</span>
      </li>
    </ul>

    <dl class="mt-4 space-y-2 text-sm">
      <div class="flex justify-between gap-4">
        <dt class="text-ink-500">Subtotal</dt>
        <dd class="font-mono tabular-nums text-ink">R$ {{ formatPrice(subtotal) }}</dd>
      </div>
      <div class="flex justify-between gap-4">
        <dt class="text-ink-500">Taxa de serviço</dt>
        <dd class="font-mono tabular-nums text-ink">R$ {{ formatPrice(fee) }}</dd>
      </div>
      <div v-if="discount > 0" class="flex justify-between gap-4 text-accent-500">
        <dt>Desconto</dt>
        <dd class="font-mono tabular-nums">-R$ {{ formatPrice(discount) }}</dd>
      </div>
    </dl>

    <div class="mt-5 flex items-baseline justify-between gap-4 border-t border-ink pt-4">
      <span class="font-semibold text-ink">Total</span>
      <span class="font-mono text-2xl font-medium tabular-nums text-ink">R$ {{ formatPrice(total) }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
interface OrderItem {
  categoryId: string
  name: string
  quantity: number
  unitPrice: number
  subtotal: number
}

defineProps<{
  items: OrderItem[]
  subtotal: number
  fee: number
  discount: number
  total: number
}>()
</script>
