// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  modules: [
    '@nuxt/eslint',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/fonts',
    '@nuxtjs/tailwindcss',
    '@nuxtjs/seo'
  ],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [{ name: 'theme-color', content: '#1868d8' }],
      link: [{ rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    },
  },

  site: {
    url: "https://hydration.ihumbak.website",
    name: "Water Tracker Hydration",
    description: "A free water tracker for iPhone and Android that shows whether you are drinking in step with your day.",
    defaultLocale: 'en'
  },

  // /privacy-policy is the address linked from the app stores. Keep it working.
  routeRules: {
    '/privacy': { redirect: { to: '/privacy-policy', statusCode: 301 } },
    '/terms-of-service': { redirect: { to: '/terms', statusCode: 301 } },
  },

  fonts: {
    families: [{ name: 'Figtree', weights: [400, 600, 700, 800] }],
  },

  // The share image is a static file (public/og.png)
  ogImage: { enabled: false },

  icon: {
    mode: "css",
    cssLayer: 'base'
  },
})
