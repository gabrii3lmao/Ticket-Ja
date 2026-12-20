<template>
  <span
    class="inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[10px] font-medium uppercase leading-4 tracking-[0.12em]"
    :class="toneClasses"
  >
    <span class="size-1.5 shrink-0" :class="dotClasses" aria-hidden="true" />
    {{ label }}
  </span>
</template>

<script setup lang="ts">
const props = defineProps<{
  status: string
  label?: string
}>()

type Tone = 'attention' | 'ink' | 'muted'

const statusMap: Record<string, { label: string; tone: Tone }> = {
  PENDING: { label: 'Pendente', tone: 'attention' },
  APPROVED: { label: 'Aprovado', tone: 'ink' },
  REJECTED: { label: 'Rejeitado', tone: 'attention' },
  DRAFT: { label: 'Rascunho', tone: 'muted' },
  PUBLISHED: { label: 'Publicado', tone: 'ink' },
  FINISHED: { label: 'Finalizado', tone: 'muted' },
  CANCELED: { label: 'Cancelado', tone: 'attention' },
  PAID: { label: 'Pago', tone: 'ink' },
  VALID: { label: 'Válido', tone: 'ink' },
  USED: { label: 'Utilizado', tone: 'muted' },
}

const config = computed(
  () => statusMap[props.status] || { label: props.status, tone: 'muted' as Tone },
)

const label = computed(() => props.label ?? config.value.label)

const toneClasses = computed(() => {
  switch (config.value.tone) {
    case 'attention':
      return 'border-accent-200 bg-accent-50 text-accent-600'
    case 'ink':
      return 'border-line-strong bg-surface text-ink'
    default:
      return 'border-line bg-transparent text-ink-500'
  }
})

const dotClasses = computed(() => {
  switch (config.value.tone) {
    case 'attention':
      return 'bg-accent'
    case 'ink':
      return 'bg-ink'
    default:
      return 'bg-ink-400'
  }
})
</script>
