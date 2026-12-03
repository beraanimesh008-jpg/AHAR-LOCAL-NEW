import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

const isValidMapsKey = (val: unknown): val is string =>
  typeof val === 'string' &&
  val.startsWith('AIza') &&
  val !== 'AIzaSyDtq7elVFXAACgClcIB2rR7OAnz4waWNeA';

const googleMapsApiKey =
  [
    process.env.GOOGLE_MAPS_API_KEY,
    process.env.MAP_API,
    process.env.VITE_GOOGLE_MAPS_API_KEY,
  ].find(isValidMapsKey) || '';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  define: {
    'import.meta.env.VITE_GOOGLE_MAPS_API_KEY': JSON.stringify(googleMapsApiKey),
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});

