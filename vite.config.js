import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './', // relative paths, so the site works at a web root or under /portfolio/
  plugins: [react()],
})
