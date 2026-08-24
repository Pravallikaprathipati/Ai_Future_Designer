import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // proxy /api requests to backend during development
      '/api': process.env.VITE_API_URL || 'http://localhost:8000',
    },
  },
})
