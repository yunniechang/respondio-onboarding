import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        improved: resolve(__dirname, 'screens/improved-step/index.html'),
        second: resolve(__dirname, 'screens/second-screen/index.html'),
      },
    },
  },
});
