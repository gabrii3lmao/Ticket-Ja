<template>
  <div>
    <PageHeader title="Categorias" eyebrow="Evento">
      <UButton
        :to="basePath"
        color="neutral"
        variant="outline"
        icon="i-lucide-arrow-left"
        label="Voltar"
      />
      <UButton color="primary" icon="i-lucide-plus" label="Nova categoria" @click="openCreate" />
    </PageHeader>

    <DataTable
      :loading="loading"
      :empty="'Nenhuma categoria cadastrada. Adicione ao menos uma para publicar o evento.'"
      :columns="5"
    >
      <template #head>
        <th>Nome</th>
        <th>Preço</th>
        <th>Quantidade</th>
        <th>Janela de vendas</th>
        <th class="text-right">Ações</th>
      </template>

      <template #body>
        <tr v-for="cat in categories" :key="cat.id">
          <td>
            <span class="font-medium text-ink">{{ cat.name }}</span>
            <span v-if="cat.description" class="mt-1 block text-xs text-ink-500">{{ cat.description }}</span>
          </td>
          <td class="font-mono text-xs text-ink-600">R$ {{ formatPrice(cat.price) }}</td>
          <td class="font-mono text-xs tabular-nums text-ink-600">{{ cat.quantity.toLocaleString('pt-BR') }}</td>
          <td class="font-mono text-xs text-ink-600">{{ formatWindow(cat) }}</td>
          <td>
            <div class="flex justify-end gap-1">
              <UButton
                color="neutral"
                variant="ghost"
                size="xs"
                icon="i-lucide-pencil"
                aria-label="Editar categoria"
                @click="openEdit(cat)"
              />
              <UButton
                color="error"
                variant="ghost"
                size="xs"
                icon="i-lucide-trash"
                aria-label="Excluir categoria"
                @click="onDelete(cat)"
              />
            </div>
          </td>
        </tr>
      </template>
    </DataTable>

    <UModal v-model:open="modalOpen" :title="editing ? 'Editar categoria' : 'Nova categoria'">
      <template #default>
        <form class="space-y-4 p-4" @submit.prevent="onSubmit">
          <UFormField label="Nome" name="name" required>
            <UInput v-model="form.name" placeholder="Ex: Pista Premium" size="lg" class="w-full" />
          </UFormField>

          <UFormField label="Descrição" name="description">
            <UTextarea v-model="form.description" placeholder="Descrição da categoria" :rows="2" class="w-full" />
          </UFormField>

          <div class="grid grid-cols-2 gap-4">
            <UFormField label="Preço (R$)" name="price" required>
              <UInput v-model.number="form.price" type="number" min="0" step="0.01" size="lg" class="w-full" />
            </UFormField>
            <UFormField label="Quantidade" name="quantity" required>
              <UInput v-model.number="form.quantity" type="number" min="1" size="lg" class="w-full" />
            </UFormField>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <UFormField label="Início das vendas" name="salesStart">
              <UInput v-model="form.salesStart" type="datetime-local" size="lg" class="w-full" />
            </UFormField>
            <UFormField label="Fim das vendas" name="salesEnd">
              <UInput v-model="form.salesEnd" type="datetime-local" size="lg" class="w-full" />
            </UFormField>
          </div>
        </form>
      </template>
      <template #footer>
        <div class="flex justify-end gap-2">
          <UButton color="neutral" variant="outline" label="Cancelar" @click="modalOpen = false" />
          <UButton color="primary" label="Salvar" :loading="mutation.isPending.value" @click="onSubmit" />
        </div>
      </template>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import type { Category } from '~/types/api'

const props = defineProps<{
  eventId: string
  basePath: string
}>()

const eventId = toRef(props, 'eventId')
const { data: categoriesData, isLoading } = useEventCategoriesQuery(eventId)
const mutation = useCategoryFormMutation(eventId)

const categories = computed(() => categoriesData.value?.data ?? [])
const loading = computed(() => isLoading.value)

const modalOpen = ref(false)
const editing = ref<Category | null>(null)

const form = reactive({
  name: '',
  description: '',
  price: 0,
  quantity: 1,
  salesStart: '',
  salesEnd: '',
})

function resetForm() {
  form.name = ''
  form.description = ''
  form.price = 0
  form.quantity = 1
  form.salesStart = ''
  form.salesEnd = ''
}

function openCreate() {
  editing.value = null
  resetForm()
  modalOpen.value = true
}

function openEdit(category: Category) {
  editing.value = category
  form.name = category.name
  form.description = category.description || ''
  form.price = Number(category.price)
  form.quantity = category.quantity
  form.salesStart = category.salesStart ? formatDateTimeLocal(category.salesStart) : ''
  form.salesEnd = category.salesEnd ? formatDateTimeLocal(category.salesEnd) : ''
  modalOpen.value = true
}

function formatWindow(category: Category): string {
  if (!category.salesStart && !category.salesEnd) return '—'
  const start = category.salesStart ? formatDate(category.salesStart) : '...'
  const end = category.salesEnd ? formatDate(category.salesEnd) : '...'
  return `${start} → ${end}`
}

async function onSubmit() {
  if (!form.name.trim()) return

  const payload = {
    name: form.name.trim(),
    description: form.description || undefined,
    price: Number(form.price),
    quantity: Number(form.quantity),
    salesStart: form.salesStart ? new Date(form.salesStart).toISOString() : undefined,
    salesEnd: form.salesEnd ? new Date(form.salesEnd).toISOString() : undefined,
  }

  if (editing.value) {
    await mutation.update(editing.value.id, payload)
  } else {
    await mutation.create(payload)
  }
  modalOpen.value = false
}

async function onDelete(category: Category) {
  if (!confirm(`Remover a categoria "${category.name}"?`)) return
  await mutation.remove(category.id)
}
</script>
