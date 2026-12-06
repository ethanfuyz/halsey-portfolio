export default defineNuxtConfig({
  compatibilityDate: '2026-10-31',
  devtools: { enabled: false },
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  ui: { fonts: false },
  colorMode: { preference: 'dark', fallback: 'dark' },
  icon: {
    serverBundle: { collections: ['lucide', 'simple-icons', 'devicon-plain'] },
    clientBundle: { scan: true, sizeLimitKb: 256 },
    fallbackToApi: false
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en-AU' },
      title: 'Halsey Pan — Federated Learning Researcher',
      meta: [
        { name: 'description', content: 'Research experience, publications and engineering projects by Halsey (Huazi) Pan, a PhD candidate and research assistant at Deakin University.' },
        { name: 'theme-color', content: '#202020' },
        { property: 'og:title', content: 'Halsey Pan — Federated Learning Researcher' },
        { property: 'og:description', content: 'Explore Huazi Pan’s work in federated learning, cybersecurity and engineering at Deakin University.' },
        { property: 'og:type', content: 'website' }
      ],
      link: [
        { rel: 'icon', type: 'image/jpeg', href: '/favicon.jpg' }
      ]
    }
  }
})
