import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { fileURLToPath, URL } from 'node:url'

// Podgląd landingu v2 w jednym pliku HTML: npx vite build -c vite.v2.config.ts
// (wymaga: npm i --no-save vite-plugin-singlefile). Zasoby dokłada scripts/v2-podglad.py.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  base: './',
  publicDir: false,
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    outDir: 'dist-v2',
    emptyOutDir: true,
    rollupOptions: { input: fileURLToPath(new URL('./v2-standalone.html', import.meta.url)) },
  },
})
