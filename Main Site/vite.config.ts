import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    rolldownOptions: {
      output: {
        // Long-lived vendor chunks: they change rarely, so browsers keep them cached
        // across content deploys, and they download in parallel with the app code.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[/\\](react|react-dom|scheduler)[/\\]/ },
            { name: 'router', test: /node_modules[/\\](react-router|cookie|set-cookie-parser)[/\\]/ },
            {
              name: 'motion',
              test: /node_modules[/\\](motion|motion-dom|motion-utils|framer-motion)[/\\]/,
            },
          ],
        },
      },
    },
  },
})
