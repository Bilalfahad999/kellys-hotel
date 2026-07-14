import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, host: true },
  build: {
    target: 'es2019',
    cssCodeSplit: true,
    reportCompressedSize: false,
    chunkSizeWarningLimit: 900,
    // Long-term-cacheable, content-hashed asset names (see public/_headers).
    rollupOptions: {
      output: {
        // Split stable vendor code into its own long-cached chunks. GSAP is not
        // listed here — it's dynamically imported and becomes its own async chunk.
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'motion-vendor': ['framer-motion'],
        },
      },
    },
  },
});
