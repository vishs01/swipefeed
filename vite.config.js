import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// On GitHub Pages the site is served from https://<user>.github.io/swipefeed/,
// so the production build is based at /swipefeed/. Local dev stays at root.
export default defineConfig(({ command }) => {
  const base = command === 'build' ? '/swipefeed/' : '/'

  return {
    base,
    // Bind to all interfaces so the dev server is reachable from your iPhone on
    // the same Wi-Fi (http://<your-mac-ip>:5173). Vite prints the Network URL.
    server: {
      host: true,
      port: 5173,
    },
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'apple-touch-icon-180x180.png',
          'icon-192x192.png',
          'icon-512x512.png',
        ],
        manifest: {
          name: 'SwipeFeed — Tech News, No Noise',
          short_name: 'SwipeFeed',
          description: 'A zero-distraction tech news reader with swipe gestures.',
          theme_color: '#09090b',
          background_color: '#09090b',
          display: 'standalone',
          orientation: 'portrait',
          scope: base,
          start_url: base,
          icons: [
            {
              src: 'icon-192x192.png',
              sizes: '192x192',
              type: 'image/png',
            },
            {
              src: 'icon-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any maskable',
            },
          ],
        },
        workbox: {
          cleanupOutdatedCaches: true,
          skipWaiting: true,
          clientsClaim: true,
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
          runtimeCaching: [
            {
              urlPattern: ({ request }) => request.destination === 'image',
              handler: 'CacheFirst',
              options: {
                cacheName: 'images-cache',
                expiration: {
                  maxEntries: 100,
                  maxAgeSeconds: 30 * 24 * 60 * 60, // 30 Days
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
      }),
    ],
  }
})
