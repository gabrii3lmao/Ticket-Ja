<template>
  <article class="relative grid grid-cols-1 border border-line bg-surface sm:grid-cols-[auto_1fr]">
    <div class="flex items-center justify-center border-b border-dashed border-line p-5 sm:border-b-0 sm:border-r">
      <slot name="qr" />
    </div>
    <div class="flex flex-col gap-3 p-5 sm:p-6">
      <slot />
    </div>
  </article>
</template>
