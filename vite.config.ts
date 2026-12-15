import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/ et https://vitest.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    // La logique de jeu est en TS pur : pas besoin de navigateur simulé.
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
