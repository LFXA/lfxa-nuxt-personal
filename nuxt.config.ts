// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: {
    enabled: true,

    timeline: {
      enabled: true,
    },
  },

  ssr: true,

  colorMode: {
    classSuffix: "",
    preference: "dark",
  },

  app: {
    head: {
      title: "LFXA personal.",
      htmlAttrs: {
        lang: "en-US",
      },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { hid: "description", name: "description", content: "" },
        { name: "format-detection", content: "telephone=no" },
      ],
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
    },
    pageTransition: { name: "page", mode: "out-in" },
  },

  css: ["@/assets/app.css", "@fortawesome/fontawesome-svg-core/styles.css"],

  modules: [
    "@nuxtjs/tailwindcss",
    "@nuxtjs/color-mode",
    "@nuxtjs/i18n",
    "@nuxt/test-utils/module",
    "nuxt-gtag",
    "@pinia/nuxt",
  ],

  gtag: {
    initMode: "manual",
    id: process.env.GOOGLE_ANALYTICS,
  },
  plugins: [{ src: "@/plugins/fontawesome.client.js" }],

  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['vue', 'pinia'],
        },
      },
    },
  },

  vite: {
    optimizeDeps: {
      include: [
        'feather-icons',
        'js-cookie',
        'uuid',
      ]
    },
    css: {
      devSourcemap: true,
    },
    build: {
      cssMinify: false,
    },
  },

  i18n: {
    bundle: {
      optimizeTranslationDirective: false,
    },
    strategy: "prefix",
    defaultLocale: "en-US",
    detectBrowserLanguage: {
      redirectOn: "no prefix", // send unprefixed URLs to the visitor's language
    },
    customRoutes: "config", // disable custom route with page components
    pages: {
      about: {
        "pt-BR": "/sobre",
      },
      projects: {
        "pt-BR": "/projetos",
      },
      "projects-id": {
        "pt-BR": "/projetos/[id]",
      },
      blog: {
        "pt-BR": "/blog",
      },
    },
    locales: [
      {
        code: "en-US",
        name: "menu.english",
      },
      {
        code: "pt-BR",
        name: "menu.portuguese",
      }
    ],
    vueI18n: "./i18n.config.ts",
  },

  nitro: {
    logLevel: 0, // Suppress all nitro logs including duplicated import warnings
  },

  compatibilityDate: "2024-12-24",
});
