<template>
  <div>
    <PageHeader title="Revisar candidatura" eyebrow="Organizadores">
      <UButton
        to="/admin/organizadores"
        color="neutral"
        variant="outline"
        icon="i-lucide-arrow-left"
        label="Voltar"
      />
    </PageHeader>

    <div v-if="loading" class="grid max-w-4xl animate-pulse gap-4">
      <div class="h-32 bg-ink-100" />
      <div class="h-20 bg-ink-100" />
    </div>

    <div v-else-if="application" class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
      <div class="lg:col-span-8">
        <section>
          <h2 class="mono-meta text-ink-500">Dados da empresa</h2>
          <dl class="mt-4 border-t border-ink">
            <div class="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-4">
              <dt class="mono-meta text-ink-500">Razão social</dt>
              <dd class="text-sm font-medium text-ink">{{ application.legalName }}</dd>
            </div>
            <div class="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-4">
              <dt class="mono-meta text-ink-500">Nome fantasia</dt>
              <dd class="text-sm text-ink">{{ application.tradeName || '—' }}</dd>
            </div>
            <div class="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-4">
              <dt class="mono-meta text-ink-500">Documento</dt>
              <dd class="font-mono text-sm text-ink">{{ application.document }}</dd>
            </div>
            <div class="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-4">
              <dt class="mono-meta text-ink-500">Solicitante</dt>
              <dd class="text-sm text-ink">{{ application.user.name }}</dd>
            </div>
            <div class="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-4">
              <dt class="mono-meta text-ink-500">E-mail</dt>
              <dd class="break-all text-sm text-ink">{{ application.user.email }}</dd>
            </div>
          </dl>

          <div
            v-if="application.rejectedReason"
            class="mt-6 border-l-2 border-accent bg-accent-50 px-4 py-3"
          >
            <p class="text-sm text-accent-700">
              <strong class="font-medium">Motivo da rejeição:</strong> {{ application.rejectedReason }}
            </p>
          </div>
        </section>
      </div>

      <aside class="lg:col-span-4">
        <div class="sticky top-24 border border-line bg-surface p-6">
          <div class="flex items-center justify-between gap-4 border-b border-line pb-4">
            <p class="mono-meta text-ink-500">Status</p>
            <StatusBadge :status="application.status" />
          </div>

          <div v-if="application.status === 'PENDING'" class="mt-6 flex flex-col gap-2">
            <UButton
              color="primary"
              size="lg"
              block
              label="Aprovar"
              :loading="isApproving"
              @click="onApprove"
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
          <p v-else class="mt-4 text-sm text-ink-500">
            Esta candidatura já foi analisada.
          </p>
        </div>
      </aside>

      <UModal v-model:open="rejectModalOpen" title="Rejeitar candidatura">
        <template #default>
          <div class="space-y-4 p-4">
            <UFormField label="Motivo da rejeição (opcional)">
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
const appId = computed(() => (route.params.id as string) || '')
const { approve, reject } = useAdminApplicationMutation()

const { data: application, isLoading: loading } = useAdminApplicationQuery(appId)

const isApproving = ref(false)
const isRejecting = ref(false)
const rejectModalOpen = ref(false)
const rejectReason = ref('')

async function onApprove() {
  isApproving.value = true
  try {
    await approve(appId.value)
    navigateTo('/admin/organizadores')
  } finally {
    isApproving.value = false
  }
}

async function onReject() {
  isRejecting.value = true
  try {
    await reject(appId.value, rejectReason.value || undefined)
    navigateTo('/admin/organizadores')
  } finally {
    isRejecting.value = false
  }
}
</script>
