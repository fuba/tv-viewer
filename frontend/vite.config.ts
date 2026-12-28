import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [svelte(), tailwindcss()],
  server: {
    port: 18089,
    proxy: {
      '/api': {
        target: 'http://localhost:18088',
        changeOrigin: false,
        ws: true
      }
    }
  }
})
