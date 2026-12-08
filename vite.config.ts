import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    tailwindcss(),
    // The Cloudflare plugin runs the Worker in workerd through Miniflare, which
    // routes its requests with an undici dispatcher. Bun's fetch() ignores that
    // dispatcher (oven-sh/bun#39247), so the plugin cannot talk to workerd and
    // `vite dev` dies on its first request. Dev therefore serves the SPA on its
    // own, and `vite build` still bundles the Worker for deployment.
    ...(command === 'build' ? [cloudflare()] : []),
  ],
  server: { port: 5173, strictPort: false },
}))
