export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false,

  modules: [
    '@nuxt/ui',
    '@peterbud/nuxt-query',
    '@pinia/nuxt',
    '@vueuse/nuxt',
  ],

  css: ['~/assets/css/main.css'],

  ui: {
    colorMode: false,
  },

  fonts: {
    families: [
      { name: 'Inter', provider: 'google', weights: [400, 500, 600, 700, 800] },
      { name: 'IBM Plex Mono', provider: 'google', weights: [400, 500] },
    ],
  },

  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      title: 'Ticket Já',
      meta: [
        { name: 'theme-color', content: '#F7F7F4' },
        { name: 'description', content: 'Encontre eventos, compre ingressos e acompanhe seus pedidos.' },
      ],
    },
  },

  components: [{ path: '~/components', pathPrefix: false }],

  imports: {
    dirs: [
      'composables/catalog',
      'composables/events',
      'composables/venues',
      'composables/orders',
      'composables/organizers',
      'composables/payments',
    ],
  },

  devServer: { port: 5173 },

  runtimeConfig: {
    public: { apiBase: process.env.NUXT_PUBLIC_API_BASE || '/api' },
  },

  nitro: {
    devProxy: {
      '/api': { target: 'http://localhost:3000/api', changeOrigin: true },
      '/docs': { target: 'http://localhost:3000', changeOrigin: true },
    },
  },

  vueQueryPluginOptions: {
    queryClientConfig: {
      defaultOptions: {
        queries: {
          staleTime: 60_000,
          retry: 1,
        },
      },
    },
  },

  pinia: {
    storesDirs: ['./app/stores/**'],
  },

  future: {
    compatibilityVersion: 4,
  },
})
