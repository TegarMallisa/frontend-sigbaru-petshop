// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@nuxt/icon', '@pinia/nuxt'],

  tailwindcss: { exposeConfig: true },

  app: {
    head: {
      title: "SIGBARU",
      meta: [
        { name: 'description', content: 'Bambu Runcing Petshop' }
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href: "/header-logo.png" },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap' }
      ]
    },
  },

  ssr: false,
  nitro: {
    preset: 'static'
  },

  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.API_BASE_URL,
    },
  },
});