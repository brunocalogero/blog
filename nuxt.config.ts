import tailwindcss from '@tailwindcss/vite'

const listParagraphsPlugin = new URL('./markdown/rehype-list-paragraphs.js', import.meta.url).href

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',

  modules: ['@nuxt/content', '@vercel/analytics/nuxt'],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  content: {
    build: {
      markdown: {
        highlight: { theme: 'one-light', langs: ['bash'] },
        remarkPlugins: { 'remark-mdc': false },
        rehypePlugins: {
          [listParagraphsPlugin]: {},
        },
      },
    },
    renderer: { anchorLinks: false },
    experimental: { sqliteConnector: 'native' },
  },

  nitro: {
    prerender: { failOnError: true },
  },

  vite: {
    plugins: [tailwindcss()],
  },
})
