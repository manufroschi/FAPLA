import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' damit die Seite unter https://<user>.github.io/FAPLA/ funktioniert
export default defineConfig({
  base: './',
  plugins: [react()],
});
