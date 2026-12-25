import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  // The backend only allows this origin (CORS_ORIGIN), so never fall back to another port.
  server: { port: 5173, strictPort: true },
  preview: { port: 5173, strictPort: true },
});
