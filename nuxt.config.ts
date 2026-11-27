// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: false },

  app: {
    // enable layout transitions to apply an automatic transition for all my layouts
    pageTransition: { name: 'page', mode: 'out-in' },

    head: {
      htmlAttrs: { lang: 'en' },
      title: 'StoryKidLand | The Story World',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            "StoryKidLand is a children's story app prototype built with Nuxt 3, Vue 3 and TypeScript.",
        },
        { name: 'theme-color', content: '#2baf66' },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
      script: [
        {
          // Runs before the page paints. If the app is loaded inside the
          // desktop showcase iframe, mark <html> so the CSS in app.vue shows
          // the plain mobile app and not the showcase again.
          innerHTML:
            "if (window.self !== window.top) document.documentElement.classList.add('in-frame')",
          tagPosition: 'head',
        },
      ],
    },
  },

  plugins: [{ src: '~/plugins/bootstrap', mode: 'client' }],
  css: ['~/public/css/font.css', '~/public/css/main.css'],
  modules: ['@nuxt/ui', 'nuxt-icons'],

  // The app is designed for a light background only. Without this, Nuxt UI
  // follows the system dark mode and the pages end up gray and hard to read.
  // A custom storage key so an old "system" value saved by earlier builds
  // in the browser is ignored.
  colorMode: {
    preference: 'light',
    fallback: 'light',
    storageKey: 'storykidland-color-mode',
  },
})
