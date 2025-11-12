import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from "path";

export default defineConfig({
    plugins: [
        react(),
        tailwindcss()
    ],
    server: {
      proxy: {
          '/api': {
              target: 'http://localhost:8080',
              changeOrigin: true
          }
      }
    },
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
            "@constants": path.resolve(__dirname, "./src/components/constants"),
            "@items": path.resolve(__dirname, "./src/components/items"),
            "@models": path.resolve(__dirname, "./src/components/models"),
            "@panels": path.resolve(__dirname, "./src/components/panels"),
            "@services": path.resolve(__dirname, "./src/components/services"),
            "@styles": path.resolve(__dirname, "./src/components/styles"),
        },
    },
})
