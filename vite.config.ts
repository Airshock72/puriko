import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { SITE } from './src/data/site.ts'

export default defineConfig({
  base: new URL(SITE.url).pathname,
  resolve: {
    alias: [{ find: /^src\//, replacement: `${path.resolve(import.meta.dirname, 'src')}/` }]
  },
  plugins: [react(), tailwindcss()]
})
