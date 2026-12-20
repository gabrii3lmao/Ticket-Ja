<template>
  <div class="inline-flex flex-col items-center">
    <div class="relative border border-ink bg-surface p-3">
      <span class="absolute left-0 top-0 size-2 border-l-2 border-t-2 border-accent" aria-hidden="true" />
      <span class="absolute right-0 top-0 size-2 border-r-2 border-t-2 border-accent" aria-hidden="true" />
      <span class="absolute bottom-0 left-0 size-2 border-b-2 border-l-2 border-accent" aria-hidden="true" />
      <span class="absolute bottom-0 right-0 size-2 border-b-2 border-r-2 border-accent" aria-hidden="true" />
      <canvas ref="canvasRef" aria-label="Código QR do ingresso" />
    </div>
    <p class="mono-meta mt-3 text-center text-ink-600">{{ code }}</p>
  </div>
</template>

<script setup lang="ts">
import QRCode from 'qrcode'

const props = defineProps<{
  code: string
  value?: string
}>()

const canvasRef = ref<HTMLCanvasElement>()

onMounted(() => {
  if (canvasRef.value) {
    QRCode.toCanvas(canvasRef.value, props.value || props.code, {
      width: 180,
      margin: 1,
      color: {
        dark: '#171717',
        light: '#ffffff',
      },
    })
  }
})
</script>
