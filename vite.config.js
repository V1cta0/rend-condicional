import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuração do Vite. O bloco "test" é lido pelo Vitest (npm test).
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
