// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui'
  ],

  // Auto-import seluruh ViewModel (MVVM) dari app/viewmodels.
  imports: {
    dirs: ['~/viewmodels']
  },

  devtools: {
    enabled: true
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'id'
      }
    }
  },

  css: ['~/assets/css/main.css'],

  colorMode: {
    preference: 'light',
    fallback: 'light',
    storageKey: 'udayana-theme'
  },

  ui: {
    eslint: {
      rules: {
        'no-unknown-classes': 'error',
        'no-conflicting-classes': 'error',
        'no-palette-colors': 'error'
      }
    }
  },

  runtimeConfig: {
    public: {
      // Otomatis dapat dioverride lewat environment variable NUXT_PUBLIC_SITE_URL saat deploy.
      siteUrl: 'https://tokoudayana.biz.id',
      // Basis Udayana Market API untuk sumber katalog produk (override: NUXT_PUBLIC_API_BASE_URL).
      apiBaseUrl: 'https://api-phoestore.phoenixtech.web.id'
    }
  },

  routeRules: {
    '/': { prerender: true },
    '/kebijakan-privasi': { prerender: true },
    '/robots.txt': { prerender: true },
    '/sitemap.xml': { prerender: true },
    '/llms.txt': { prerender: true }
  },

  compatibilityDate: '2026-06-30',

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [
        '/',
        '/kebijakan-privasi',
        '/robots.txt',
        '/sitemap.xml',
        '/llms.txt'
      ]
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})
