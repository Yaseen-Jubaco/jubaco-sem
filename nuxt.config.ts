export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  modules: ['@nuxtjs/i18n', '@nuxt/fonts'],
  css: ['~/assets/css/tokens.css', '~/assets/css/base.css'],
  runtimeConfig: {
    directusUrl: '',
    directusReadToken: '',
    directusCreateToken: '',
    cachePurgeSecret: '',
    trustedProxyCidrs: '',
    public: { siteUrl: '' }
  },
  i18n: {
    strategy: 'prefix_except_default', defaultLocale: 'en', baseUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://example.com', lazy: true, fallbackLocale: 'en', langDir: 'locales', restructureDir: 'i18n',
    detectBrowserLanguage: { useCookie: true, cookieKey: 'i18n_redirected', redirectOn: 'root' },
    locales: [
      { code: 'en', language: 'en', dir: 'ltr', name: 'English', file: 'en.json' },
      { code: 'ar', language: 'ar', dir: 'rtl', name: 'العربية', file: 'ar.json' }
    ]
  },
  fonts: { families: [
    { name: 'Inter', provider: 'google' }, { name: 'IBM Plex Sans', provider: 'google', weights: [400, 600] },
    { name: 'IBM Plex Sans Arabic', provider: 'google', weights: [400, 600, 700] },
    { name: 'Noto Sans Arabic', provider: 'google', weights: [400, 700] }] },
  routeRules: {
    '/**': { swr: 300 },
  },
  app: { head: { meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }] } }
})
