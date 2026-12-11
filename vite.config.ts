import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const drafts = fileURLToPath(new URL('./src/data/imported.drafts.json', import.meta.url))
const empty = fileURLToPath(new URL('./src/data/empty.json', import.meta.url))

// Sitio de usuario en GitHub Pages (https://snaider777.github.io), así que la base es "/".
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // Los borradores solo entran en desarrollo y en `npm run build:drafts`.
      'virtual:imported-drafts': mode !== 'production' && existsSync(drafts) ? drafts : empty,
    },
  },
  build: {
    target: 'es2022',
    cssCodeSplit: false,
  },
}))
