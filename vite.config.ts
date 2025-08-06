import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// https://vitejs.dev/config/
export default defineConfig({
  root: resolve(__dirname, 'src/web'),
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: resolve(__dirname, 'dist/web'),
    // rollupOptions: {
    //   input: {
    //     main: resolve(__dirname, 'src/web/index.html'),
    //   },
    // },
  },
  server: {
    port: 3000,
  },
})
