import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// https://vitejs.dev/config/
export default defineConfig({
  root: resolve(__dirname, 'src/web'),
  plugins: [react(), viteSingleFile()],
  test: {
    root: resolve(__dirname),
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: resolve(__dirname, 'dist/web'),
    // vite-plugin-singlefile will handle inlining, so we can simplify the config
    sourcemap: false,
  },
  server: {
    port: 3000,
  },
});
