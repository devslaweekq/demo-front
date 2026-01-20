import { viteCommonjs } from '@originjs/vite-plugin-commonjs';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  root: './',
  plugins: [react(), viteCommonjs()],
  server: {
    port: 4301,
    host: true,
    proxy: {
      '/api/v1/demo': {
        target: 'http://localhost:4300',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  preview: {
    port: 4301,
    host: true,
    proxy: {
      '/api/v1/demo': {
        target: 'http://host.docker.internal:4300',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  build: {
    outDir: 'build',
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          antd: ['antd', '@ant-design/icons'],
          leaflet: ['leaflet'],
          vendor: ['axios'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
  define: {
    global: 'globalThis',
  },
  publicDir: 'public',
});
