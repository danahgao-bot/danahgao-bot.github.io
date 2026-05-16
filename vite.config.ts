import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// GitHub Pages (user site https://danahgao-bot.github.io/) serves from repo root URL → base '/'.
// Build output goes to /docs for "Deploy from branch" → /docs folder (Settings → Pages).
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
})
