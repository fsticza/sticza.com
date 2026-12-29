import pkg from './package.json' with { type: 'json' }

const title = 'Ferenc Sticza | Principal / Staff Software Engineer'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-30',

  // Pages, layouts and assets stay at the repository root instead of app/
  srcDir: '.',
  dir: {
    public: 'static'
  },

  app: {
    // Nothing teleports here. Left visible, the empty container pushes a blank
    // last page into a CV whose text ends at the bottom of a page.
    teleportAttrs: { hidden: true },

    head: {
      htmlAttrs: { lang: 'en' },
      title,
      meta: [
        { name: 'description', content: pkg.description },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'sticza.com' },
        { name: 'msapplication-TileColor', content: '#2d2d2d' },
        { name: 'theme-color', content: '#2d2d2d' },
        { property: 'og:image', content: '/android-chrome-512x512.png' },
        { property: 'og:image:width', content: '512' },
        { property: 'og:image:height', content: '512' },
        { property: 'og:description', content: pkg.description },
        { property: 'og:title', content: title },
        { property: 'og:url', content: 'https://sticza.com' },
        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-title', content: 'sticza.com' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'mask-icon', href: '/safari-pinned-tab.svg', color: '#ffea7d' }
      ]
    }
  },

  features: {
    // Styles are inlined so the pdf:* scripts can print from file://. The CV
    // layout is the exception: it loads Bootstrap for the browser only, and the
    // CV PDFs rely on the plainer look without it.
    inlineStyles: id => Boolean(id?.includes('.vue') && !id.includes('layouts/cv.vue'))
  },

  vue: {
    compilerOptions: {
      // Keep the spaces between inline elements, as Vue 2 did. They affect the
      // gap between buttons and the text extracted from the CV pages.
      whitespace: 'preserve'
    }
  },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          // Bootstrap 4 predates the Sass module system
          quietDeps: true,
          silenceDeprecations: ['import', 'global-builtin', 'color-functions']
        }
      }
    }
  }
})
