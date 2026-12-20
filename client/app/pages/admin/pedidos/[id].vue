<template>
  <div>
    <PageHeader title="Detalhe do pedido" eyebrow="Pedidos">
      <UButton
        to="/admin/pedidos"
        color="neutral"
        variant="outline"
        icon="i-lucide-arrow-left"
        label="Voltar"
      />
    </PageHeader>

    <div v-if="loading" class="grid max-w-4xl animate-pulse gap-4">
      <div class="h-40 bg-ink-100" />
      <div class="h-28 bg-ink-100" />
    </div>

    <div v-else-if="order" class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
      <div class="space-y-10 lg:col-span-8">
        <section>
          <h2 class="mono-meta text-ink-500">Valores</h2>
          <dl class="mt-4 grid grid-cols-2 gap-px border-y border-ink bg-line sm:grid-cols-4">
            <div class="bg-paper p-4">
              <dt class="mono-meta text-ink-500">Subtotal</dt>
              <dd class="mt-2 font-mono text-sm text-ink">R$ {{ Number(order.subtotal).toFixed(2).replace('.', ',') }}</dd>
            </div>
            <div class="bg-paper p-4">
              <dt class="mono-meta text-ink-500">Taxa de serviço</dt>
              <dd class="mt-2 font-mono text-sm text-ink">R$ {{ Number(order.fee).toFixed(2).replace('.', ',') }}</dd>
            </div>
            <div class="bg-paper p-4">
              <dt class="mono-meta text-ink-500">Desconto</dt>
              <dd class="mt-2 font-mono text-sm text-ink">R$ {{ Number(order.discount).toFixed(2).replace('.', ',') }}</dd>
            </div>
            <div class="bg-paper p-4">
              <dt class="mono-meta text-ink-500">Total</dt>
              <dd class="mt-2 font-mono text-base font-medium text-ink">R$ {{ Number(order.total).toFixed(2).replace('.', ',') }}</dd>
            </div>
          </dl>
        </section>

        <section v-if="order.user">
          <h2 class="mono-meta text-ink-500">Comprador</h2>
          <dl class="mt-4 border-t border-line">
            <div class="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4">
              <dt class="mono-meta text-ink-500">Nome</dt>
              <dd class="text-sm text-ink">{{ order.user.name }}</dd>
            </div>
            <div class="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4">
              <dt class="mono-meta text-ink-500">E-mail</dt>
              <dd class="break-all text-sm text-ink">{{ order.user.email }}</dd>
            </div>
          </dl>
        </section>
      </div>

      <aside class="lg:col-span-4">
        <div class="sticky top-24 border border-line bg-surface p-6">
          <div class="flex items-center justify-between gap-4 border-b border-line pb-4">
            <p class="mono-meta text-ink-500">Pedido</p>
            <StatusBadge :status="order.status" />
          </div>
          <p class="mt-4 break-all font-mono text-sm font-medium text-ink">
            #{{ order.id }}
          </p>
          <p class="mt-4 font-mono text-3xl font-medium tabular-nums text-ink">
            R$ {{ Number(order.total).toFixed(2).replace('.', ',') }}
          </p>

          <div v-if="order.status === 'PENDING'" class="mt-6 flex flex-col gap-2 border-t border-line pt-6">
            <UButton
              color="primary"
              size="lg"
              block
              label="Confirmar pagamento"
              :loading="isConfirming"
              @click="onConfirm"
            />
            <UButton
              color="error"
              variant="outline"
              size="lg"
              block
              label="Rejeitar"
              :loading="isRejecting"
              @click="rejectModalOpen = true"
            />
          </div>
        </div>
      </aside>

      <UModal v-model:open="rejectModalOpen" title="Rejeitar pagamento">
        <template #default>
          <div class="space-y-4 p-4">
            <UFormField label="Motivo (opcional)">
              <UTextarea v-model="rejectReason" placeholder="Explique o motivo..." :rows="3" class="w-full" />
            </UFormField>
          </div>
        </template>
        <template #footer>
          <div class="flex justify-end gap-2">
            <UButton color="neutral" variant="outline" label="Cancelar" @click="rejectModalOpen = false" />
            <UButton color="error" label="Rejeitar" :loading="isRejecting" @click="onReject" />
          </div>
        </template>
      </UModal>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'admin',
})

const route = useRoute()
const orderId = route.params.id as string
const { confirm, reject } = useAdminPaymentMutation()

const { data: order, isLoading: loading } = useAdminPaymentDetailQuery(ref(orderId))

const isConfirming = ref(false)
const isRejecting = ref(false)
const rejectModalOpen = ref(false)
const rejectReason = ref('')

async function onConfirm() {
  isConfirming.value = true
  try {
    await confirm(orderId)
    navigateTo('/admin/pedidos')
  } finally {
    isConfirming.value = false
  }
}

async function onReject() {
  isRejecting.value = true
  try {
    await reject(orderId, rejectReason.value || undefined)
    navigateTo('/admin/pedidos')
  } finally {
    isRejecting.value = false
  }
}
</script>
