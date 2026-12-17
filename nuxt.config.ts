export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  runtimeConfig: {
    // The Legaci API's URL, read only on the server. Set NUXT_LEGACI_URL.
    legaciUrl: 'http://127.0.0.1:8000',
  },
})
