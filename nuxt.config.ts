import { THEME_BOOTSTRAP_SCRIPT } from './app/utils/theme'
import { DEFAULT_LOCAL_ORIGIN, resolveSearchSite } from './app/utils/seo'

const siteUrl = process.env.NUXT_PUBLIC_SITE_URL ?? DEFAULT_LOCAL_ORIGIN
const { indexable } = resolveSearchSite(siteUrl)

export default defineNuxtConfig({
  compatibilityDate: '2026-09-21',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  components: false,
  modules: ['@nuxt/eslint', '@nuxt/icon', 'nuxt-gtag'],
  icon: {
    provider: 'none',
    serverBundle: {
      collections: ['devicon', 'ph'],
    },
    clientBundle: {
      icons: ['ph:codepen-logo', 'ph:github-logo', 'ph:linkedin-logo'],
      scan: false,
      sizeLimitKb: 32,
    },
  },
  runtimeConfig: {
    public: {
      siteUrl,
    },
  },
  gtag: {
    id: 'G-CRTHWFY5XP',
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/resume', '/robots.txt', '/sitemap.xml'],
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#fdfbf9' },
        ...(!indexable ? [{ name: 'robots', content: 'noindex' }] : []),
      ],
      script: [{ innerHTML: THEME_BOOTSTRAP_SCRIPT }],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'stylesheet', href: 'https://use.typekit.net/dsu3xor.css' },
      ],
    },
  },
})
