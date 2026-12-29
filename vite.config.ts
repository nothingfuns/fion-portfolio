import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';
import { resolve } from 'node:path';

const pages = ['index', 'about', 'projects', 'contact', 'playground', 'projects/66-days', 'projects/pip', 'projects/robotic-mediator', 'projects/firstdate', 'projects/ospace'];

export default defineConfig({
  plugins: [react(), tailwind()],
  resolve: { alias: { '@': resolve(__dirname, 'src') } },
  build: {
    rollupOptions: { input: Object.fromEntries(pages.map(p => [p, resolve(__dirname, `${p}.html`)])) },
  },
});
