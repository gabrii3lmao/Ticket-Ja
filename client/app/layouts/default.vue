<template>
  <div class="flex min-h-screen flex-col bg-paper text-ink">
    <AppHeader />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
