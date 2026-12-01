import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: '/',
  plugins: [react()],
  // Prevent Vite/Vitest from walking up into sibling workspace PostCSS/Tailwind configs.
  css: {
    postcss: {},
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
    globals: true,
  },
})
