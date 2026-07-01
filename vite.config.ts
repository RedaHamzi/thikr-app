import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync } from 'fs'
import { resolve } from 'path'

// Inline plugin: copies sql-wasm.wasm to dist/assets (needed by jeep-sqlite in browser)
function copySqlWasm() {
  return {
    name: 'copy-sql-wasm',
    closeBundle() {
      const src = resolve(__dirname, 'node_modules/sql.js/dist/sql-wasm.wasm')
      const destDir = resolve(__dirname, 'dist/assets')
      try {
        mkdirSync(destDir, { recursive: true })
        copyFileSync(src, resolve(destDir, 'sql-wasm.wasm'))
      } catch (e) {
        console.warn('[copy-sql-wasm] Could not copy WASM:', e)
      }
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    copySqlWasm(),
  ],
  build: {
    outDir: 'dist',
  },
  optimizeDeps: {
    exclude: ['jeep-sqlite'],
  },
})

