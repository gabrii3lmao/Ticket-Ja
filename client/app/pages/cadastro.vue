<template>
  <div>
    <AppContainer>
      <div class="grid grid-cols-1 lg:grid-cols-12">
        <div class="hidden border-r border-line py-20 pr-10 lg:col-span-5 lg:flex lg:flex-col lg:justify-between">
          <p class="mono-meta flex items-center gap-2 text-ink-500">
            <span class="size-2 bg-accent" aria-hidden="true" />
            Cadastro
          </p>
          <h1 class="display-xl text-ink">Criar<br />conta<span class="text-accent">.</span></h1>
          <p class="max-w-xs text-sm leading-relaxed text-ink-500">
            {{ isOrganizer ? 'Cadastre-se para vender ingressos e publicar seus eventos.' : 'Cadastre-se para comprar ingressos e acompanhar seus pedidos.' }}
          </p>
        </div>

        <div class="py-12 lg:col-span-7 lg:py-20 lg:pl-12">
          <div class="w-full max-w-md">
            <p class="mono-meta text-ink-500 lg:hidden">Cadastro</p>
            <h1 class="mt-4 text-3xl font-bold tracking-[-0.02em] text-ink lg:hidden">
              Criar conta<span class="text-accent">.</span>
            </h1>
            <p class="mt-2 text-sm text-ink-500 lg:mt-0">
              {{ isOrganizer ? 'Cadastre-se para vender ingressos' : 'Cadastre-se para comprar ingressos' }}
            </p>

            <div class="mt-8 grid grid-cols-2 gap-0 border border-line">
              <button
                type="button"
                class="px-4 py-3 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors"
                :class="!isOrganizer ? 'bg-ink text-paper' : 'bg-transparent text-ink-600 hover:bg-ink-100'"
                @click="accountType = 'BUYER'"
              >
                Comprar ingressos
              </button>
              <button
                type="button"
                class="border-l border-line px-4 py-3 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors"
                :class="isOrganizer ? 'bg-ink text-paper' : 'bg-transparent text-ink-600 hover:bg-ink-100'"
                @click="accountType = 'ORGANIZER'"
              >
                Vender ingressos
              </button>
            </div>

            <form class="mt-6 space-y-5" @submit.prevent="onSubmit">
              <UFormField label="Nome completo" name="name" :error="errors.name">
                <UInput
                  v-model="name"
                  placeholder="Seu nome"
                  icon="i-lucide-user"
                  size="lg"
                  class="w-full"
                />
              </UFormField>

              <UFormField label="E-mail" name="email" :error="errors.email">
                <UInput
                  v-model="email"
                  type="email"
                  placeholder="seu@email.com"
                  icon="i-lucide-mail"
                  size="lg"
                  class="w-full"
                />
              </UFormField>

              <UFormField label="Senha" name="password" :error="errors.password">
                <UInput
                  v-model="password"
                  type="password"
                  placeholder="Mínimo 6 caracteres"
                  icon="i-lucide-lock"
                  size="lg"
                  class="w-full"
                />
              </UFormField>

              <UFormField label="Confirmar senha" name="confirmPassword" :error="errors.confirmPassword">
                <UInput
                  v-model="confirmPassword"
                  type="password"
                  placeholder="Repita a senha"
                  icon="i-lucide-lock"
                  size="lg"
                  class="w-full"
                />
              </UFormField>

              <template v-if="isOrganizer">
                <div class="border-t border-line pt-5">
                  <p class="mono-meta mb-4 text-ink-500">Dados da empresa</p>

                  <div class="space-y-5">
                    <UFormField label="Razão Social" name="legalName" :error="errors.legalName">
                      <UInput v-model="legalName" placeholder="Nome da empresa" size="lg" class="w-full" />
                    </UFormField>

                    <UFormField label="Nome Fantasia" name="tradeName" :error="errors.tradeName">
                      <UInput v-model="tradeName" placeholder="Nome exibido ao público (opcional)" size="lg" class="w-full" />
                    </UFormField>

                    <UFormField label="CPF ou CNPJ" name="document" :error="errors.document">
                      <UInput v-model="document" placeholder="Apenas números" size="lg" class="w-full" />
                    </UFormField>
                  </div>
                </div>
              </template>

              <UButton
                type="submit"
                color="primary"
                size="lg"
                block
                :loading="loading"
                :label="isOrganizer ? 'Cadastrar como organizador' : 'Criar conta'"
              />

              <p class="text-center text-sm text-ink-500">
                Já tem uma conta?
                <NuxtLink to="/login" class="font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-500">
                  Entrar
                </NuxtLink>
              </p>
            </form>
          </div>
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
  layout: 'default',
})

const { register, loading } = useAuth()

const registerSchema = toTypedSchema(
  z
    .object({
      name: z.string().min(1, 'Nome é obrigatório').min(3, 'Nome deve ter pelo menos 3 caracteres'),
      email: z.string().min(1, 'E-mail é obrigatório').email('E-mail inválido'),
      password: z
        .string()
        .min(1, 'Senha é obrigatória')
        .min(6, 'Senha deve ter pelo menos 6 caracteres'),
      confirmPassword: z.string().min(1, 'Confirmação de senha é obrigatória'),
      accountType: z.enum(['BUYER', 'ORGANIZER']),
      legalName: z.string().optional(),
      tradeName: z.string().optional(),
      document: z.string().optional(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: 'As senhas não coincidem',
      path: ['confirmPassword'],
    })
    .refine((data) => data.accountType !== 'ORGANIZER' || !!data.legalName, {
      message: 'Razão social é obrigatória',
      path: ['legalName'],
    })
    .refine((data) => data.accountType !== 'ORGANIZER' || (data.document?.length ?? 0) >= 11, {
      message: 'Documento inválido',
      path: ['document'],
    }),
)

const { handleSubmit, errors, defineField } = useForm({
  validationSchema: registerSchema,
  initialValues: {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    accountType: 'BUYER' as 'BUYER' | 'ORGANIZER',
    legalName: '',
    tradeName: '',
    document: '',
  },
})

const [name] = defineField('name')
const [email] = defineField('email')
const [password] = defineField('password')
const [confirmPassword] = defineField('confirmPassword')
const [accountType] = defineField('accountType')
const [legalName] = defineField('legalName')
const [tradeName] = defineField('tradeName')
const [document] = defineField('document')

const isOrganizer = computed(() => accountType.value === 'ORGANIZER')

const onSubmit = handleSubmit(async (formValues) => {
  await register({
    name: formValues.name,
    email: formValues.email,
    password: formValues.password,
    role: formValues.accountType,
    organizer:
      formValues.accountType === 'ORGANIZER'
        ? {
            legalName: formValues.legalName || '',
            tradeName: formValues.tradeName || undefined,
            document: formValues.document || '',
          }
        : undefined,
  })
})
</script>
