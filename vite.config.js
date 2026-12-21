import { defineConfig } from 'vite';
// base './' is required so assets load from the app bundle inside Capacitor.
export default defineConfig({ base: './', build: { outDir: 'dist' } });
