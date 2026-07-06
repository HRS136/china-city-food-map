import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.indexOf('node_modules') >= 0) {
            if (id.indexOf('echarts') >= 0 || id.indexOf('zrender') >= 0) {
              return 'charts';
            }

            if (id.indexOf('react') >= 0) {
              return 'react';
            }
          }
        },
      },
    },
  },
});
