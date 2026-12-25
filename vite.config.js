/**
 * @file vite.config.js
 * @description Vite bundler and local development server configuration for the
 * React portfolio application.
 */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Bind local dev server explicitly to loopback on port 5173
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
});
