import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { compression } from 'vite-plugin-compression2'
import { visualizer } from 'rollup-plugin-visualizer'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    compression({ algorithms: ['gzip', 'brotliCompress'] }),
    visualizer({
        open: false, // Don't open automatically in CI/Headless
        gzipSize: true,
        brotliSize: true,
        filename: 'stats.html'
    })
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
            if (id.includes('node_modules')) {
                return 'vendor';
            }
        },
      },
    },
  },
})
