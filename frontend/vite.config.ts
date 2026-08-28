import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
  build: {
    // Raise the chunk size warning threshold; Three.js is inherently large
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        /**
         * Manual chunk strategy:
         * - three: Three.js render core (largest dependency by far)
         * - vendor: all other node_modules
         * - app: application code
         *
         * This yields smaller initial load; Three.js is only needed by the
         * OceanViewer and can begin loading in parallel with the app shell.
         */
        manualChunks(id: string) {
          if (id.includes('node_modules/three')) {
            return 'three';
          }
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        },
      },
    },
  },
});
