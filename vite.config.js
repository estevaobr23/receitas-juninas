import { defineConfig } from 'vite';

export default defineConfig({
  // Abre o navegador automaticamente ao rodar "npm run dev"
  server: {
    open: true,
    port: 5173,
  },
  // Gera o site final na pasta "dist" com "npm run build"
  build: {
    outDir: 'dist',
  },
});
