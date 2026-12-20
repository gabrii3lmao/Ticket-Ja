<template>
  <div>
    <AppContainer>
      <div class="grid grid-cols-1 lg:grid-cols-12">
        <div class="hidden border-r border-line py-20 pr-10 lg:col-span-5 lg:flex lg:flex-col lg:justify-between">
          <p class="mono-meta flex items-center gap-2 text-ink-500">
            <span class="size-2 bg-accent" aria-hidden="true" />
            Acesso
          </p>
          <h1 class="display-xl text-ink">Entrar<span class="text-accent">.</span></h1>
          <p class="max-w-xs text-sm leading-relaxed text-ink-500">
            Acesse sua conta para comprar ingressos, acompanhar pedidos e gerenciar seus eventos.
          </p>
        </div>

        <div class="flex items-center py-12 lg:col-span-7 lg:py-20 lg:pl-12">
          <div class="w-full max-w-md">
            <p class="mono-meta text-ink-500 lg:hidden">Acesso</p>
            <h1 class="mt-4 text-3xl font-bold tracking-[-0.02em] text-ink lg:hidden">
              Entrar<span class="text-accent">.</span>
            </h1>
            <p class="mt-2 text-sm text-ink-500 lg:mt-0">
              Acesse sua conta para comprar ingressos
            </p>

            <form class="mt-8 space-y-5 border-t border-ink pt-6" @submit.prevent="onSubmit">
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
                  placeholder="Sua senha"
                  icon="i-lucide-lock"
                  size="lg"
                  class="w-full"
                />
              </UFormField>

              <UButton
                type="submit"
                color="primary"
                size="lg"
                block
                :loading="loading"
                label="Entrar"
              />

              <p class="text-center text-sm text-ink-500">
                Não tem uma conta?
                <NuxtLink to="/cadastro" class="font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-500">
                  Cadastre-se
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

const { login, loading } = useAuth()

const loginSchema = toTypedSchema(
  z.object({
    email: z.string().min(1, 'E-mail é obrigatório').email('E-mail inválido'),
    password: z.string().min(1, 'Senha é obrigatória'),
  }),
)

const { handleSubmit, errors, defineField } = useForm({
  validationSchema: loginSchema,
  initialValues: {
    email: '',
    password: '',
  },
})

const [email] = defineField('email')
const [password] = defineField('password')

const onSubmit = handleSubmit(async (formValues) => {
  await login(formValues)
})
</script>
