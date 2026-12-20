<template>
  <div>
    <AppContainer>
      <div class="py-10 lg:py-14">
        <p class="mono-meta flex items-center gap-2 text-ink-500">
          <span class="size-2 bg-accent" aria-hidden="true" />
          Conta
        </p>
        <h1 class="display-l mt-5 text-ink">Seja organizador<span class="text-accent">.</span></h1>
        <p class="mt-4 max-w-xl text-base leading-relaxed text-ink-500">
          Preencha os dados da sua empresa para solicitar acesso de organizador.
        </p>

        <AccountNav class="mt-8" />

        <div v-if="isLoading" class="max-w-xl animate-pulse border border-line p-6">
          <div class="h-4 w-40 bg-ink-100" />
          <div class="mt-4 h-4 w-64 bg-ink-100" />
        </div>

        <div
          v-else-if="isOrganizer"
          class="max-w-xl border-l-2 border-accent bg-surface p-6"
        >
          <p class="mono-meta text-accent-500">Acesso liberado</p>
          <p class="mt-3 text-lg font-bold text-ink">Você já é um organizador!</p>
          <NuxtLink
            v-if="user?.role === 'ORGANIZER'"
            to="/organizador"
            class="mono-meta mt-4 inline-flex items-center gap-2 border-b border-ink pb-1 text-ink hover:text-accent-500"
          >
            Acessar painel do organizador
            <UIcon name="i-lucide-arrow-up-right" class="size-3.5" aria-hidden="true" />
          </NuxtLink>
          <NuxtLink
            v-else
            to="/admin"
            class="mono-meta mt-4 inline-flex items-center gap-2 border-b border-ink pb-1 text-ink hover:text-accent-500"
          >
            Acessar painel admin
            <UIcon name="i-lucide-arrow-up-right" class="size-3.5" aria-hidden="true" />
          </NuxtLink>
        </div>

        <div v-else-if="application && !resubmitting" class="max-w-xl">
          <div class="flex items-center justify-between gap-4 border-t border-ink pt-5">
            <h2 class="text-xl font-bold tracking-[-0.01em] text-ink">Sua candidatura</h2>
            <StatusBadge :status="application.status" />
          </div>

          <dl class="mt-4 border-t border-line">
            <div class="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4">
              <dt class="mono-meta text-ink-500">Razão Social</dt>
              <dd class="text-sm text-ink">{{ application.legalName }}</dd>
            </div>
            <div class="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4">
              <dt class="mono-meta text-ink-500">Nome Fantasia</dt>
              <dd class="text-sm text-ink">{{ application.tradeName || '—' }}</dd>
            </div>
            <div class="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4">
              <dt class="mono-meta text-ink-500">Documento</dt>
              <dd class="font-mono text-sm text-ink">{{ application.document }}</dd>
            </div>
            <div class="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4">
              <dt class="mono-meta text-ink-500">Enviada em</dt>
              <dd class="text-sm text-ink">{{ formatDate(application.createdAt, { month: 'long' }) }}</dd>
            </div>
          </dl>

          <div v-if="application.status === 'PENDING'" class="mt-6 border-l-2 border-line pl-4">
            <p class="text-sm leading-relaxed text-ink-600">
              Sua candidatura está sendo analisada. Você receberá um retorno quando for aprovada ou rejeitada.
            </p>
          </div>

          <div v-if="application.status === 'REJECTED'" class="mt-6 space-y-4">
            <div v-if="application.rejectedReason" class="border-l-2 border-accent bg-accent-50 px-4 py-3">
              <p class="text-sm text-accent-700">
                <strong class="font-medium">Motivo da rejeição:</strong> {{ application.rejectedReason }}
              </p>
            </div>
            <UButton color="primary" label="Reenviar candidatura" @click="startResubmit" />
          </div>
        </div>

        <div v-else class="max-w-xl">
          <form class="space-y-5 border-t border-ink pt-6" @submit.prevent="onSubmit">
            <UFormField label="Razão Social" name="legalName" :error="errors.legalName" required>
              <UInput v-model="legalName" placeholder="Nome da empresa" size="lg" class="w-full" />
            </UFormField>

            <UFormField label="Nome Fantasia" name="tradeName" :error="errors.tradeName">
              <UInput v-model="tradeName" placeholder="Nome que aparece para o público (opcional)" size="lg" class="w-full" />
            </UFormField>

            <UFormField label="CPF ou CNPJ" name="document" :error="errors.document" required>
              <UInput v-model="document" placeholder="Apenas números" size="lg" class="w-full" />
            </UFormField>

            <UButton type="submit" color="primary" size="lg" block :loading="isSubmitting" label="Enviar candidatura" />
          </form>
        </div>
      </div>
    </AppContainer>
  </div>
</template>

<script setup lang="ts">
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'

definePageMeta({
  middleware: 'auth',
  layout: 'default',
})

const { user } = useAuth()

const { data: application, isLoading } = useMyOrganizerApplicationQuery()
const submitMutation = useSubmitOrganizerApplicationMutation()

const isOrganizer = computed(
  () => user.value?.role === 'ORGANIZER' || user.value?.role === 'ADMIN',
)
const resubmitting = ref(false)

const schema = toTypedSchema(
  z.object({
    legalName: z.string().min(1, 'Razão social é obrigatória'),
    tradeName: z.string().optional(),
    document: z.string().min(1, 'Documento é obrigatório').min(11, 'Documento inválido'),
  }),
)

const { handleSubmit, errors, defineField, setValues } = useForm({
  validationSchema: schema,
  initialValues: {
    legalName: '',
    tradeName: '',
    document: '',
  },
})

const [legalName] = defineField('legalName')
const [tradeName] = defineField('tradeName')
const [document] = defineField('document')

const isSubmitting = computed(() => submitMutation.isPending.value)

function startResubmit() {
  setValues({
    legalName: application.value?.legalName || '',
    tradeName: application.value?.tradeName || '',
    document: application.value?.document || '',
  })
  resubmitting.value = true
}

const onSubmit = handleSubmit(async (formValues) => {
  try {
    await submitMutation.submit({
      legalName: formValues.legalName,
      tradeName: formValues.tradeName || undefined,
      document: formValues.document,
    })
    resubmitting.value = false
  } catch {
    // Errors are surfaced by the mutation toast
  }
})
</script>
