import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    proxy: {
      // 1. Proxy for the Fast Engine
      '/api/fast': {
        target: ' https://tannu-learning--face-restoration-api-restore-fast.modal.run', 
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/fast/, '')
      },
      // 2. Proxy for the Studio Engine
      '/api/studio': {
        target: ' https://tannu-learning--face-restoration-api-restore-studio.modal.run',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/studio/, '')
      }
    }
  }
})