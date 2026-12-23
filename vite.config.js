import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    strictPort: true,
    // Respecte le port attribué par l'environnement (préview), sinon défaut Vite
    port: process.env.PORT ? Number(process.env.PORT) : undefined,
  },
})
