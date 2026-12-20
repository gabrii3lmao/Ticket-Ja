<template>
  <footer class="mt-auto border-t border-ink bg-paper">
    <div class="mx-auto w-full max-w-[90rem] px-5 pb-10 pt-14 sm:px-8 lg:px-12">
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <div class="flex items-center gap-2.5">
            <span class="flex size-8 items-center justify-center bg-ink font-mono text-[11px] font-medium text-paper">TJ</span>
            <span class="text-lg font-bold tracking-[-0.02em] text-ink">Ticket Já</span>
          </div>
          <p class="mt-5 max-w-sm text-sm leading-relaxed text-ink-500">
            A maneira mais direta de comprar ingressos para os melhores eventos, shows, teatros e esportes.
          </p>
        </div>

        <div class="lg:col-span-2 lg:col-start-7">
          <h3 class="mono-meta text-ink-500">Eventos</h3>
          <ul class="mt-4 space-y-3 text-sm">
            <li>
              <NuxtLink to="/eventos" class="text-ink transition-colors hover:text-accent-500">Ver todos</NuxtLink>
            </li>
          </ul>
        </div>

        <div class="lg:col-span-2">
          <h3 class="mono-meta text-ink-500">Minha Conta</h3>
          <ul class="mt-4 space-y-3 text-sm">
            <li>
              <NuxtLink to="/minha-conta/ingressos" class="text-ink transition-colors hover:text-accent-500">Meus Ingressos</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/minha-conta/pedidos" class="text-ink transition-colors hover:text-accent-500">Meus Pedidos</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/minha-conta/organizador" class="text-ink transition-colors hover:text-accent-500">Seja organizador</NuxtLink>
            </li>
          </ul>
        </div>

        <div class="lg:col-span-2">
          <h3 class="mono-meta text-ink-500">Suporte</h3>
          <ul class="mt-4 space-y-3 text-sm">
            <li>
              <a href="mailto:contato@ticketja.com.br" class="break-all font-mono text-xs text-ink transition-colors hover:text-accent-500">
                contato@ticketja.com.br
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-14 flex flex-col gap-2 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p class="mono-meta text-ink-500">&copy; {{ new Date().getFullYear() }} Ticket Já</p>
        <p class="mono-meta text-ink-500">Todos os direitos reservados</p>
      </div>
    </div>
  </footer>
</template>
