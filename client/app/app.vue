<template>
  <UApp :toaster="{ position: 'top-right', duration: 5000 }">
    <NuxtLoadingIndicator color="#E53935" :height="2" />
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage :transition="{ name: 'page', mode: 'out-in' }" />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

const authStore = useAuthStore()
authStore.restoreSession()

const { refreshUser } = useAuth()

onMounted(() => {
  refreshUser()
})
</script>
