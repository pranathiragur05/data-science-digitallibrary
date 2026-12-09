import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Relative asset paths so the build also works when opened from a file path.
  base: './',
  plugins: [react()],
  server: { port: 5173 },
  build: {
    outDir: 'dist',
    sourcemap: false,
    // Keep small images inside the JS bundle, so the single-file build stays self-contained.
    assetsInlineLimit: 96 * 1024,
  },
})
