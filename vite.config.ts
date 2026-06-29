import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

const isReplit = process.env.REPL_ID !== undefined;

// PORT: use env var (Replit sets it), fallback to 5173 for localhost
const port = Number(process.env.PORT ?? 5173);

// BASE_PATH: use env var (Replit sets it), fallback to '/' for localhost
const basePath = process.env.BASE_PATH ?? '/';

const replitPlugins = isReplit
  ? await Promise.all([
      import('@replit/vite-plugin-runtime-error-modal').then((m) => m.default()),
      import('@replit/vite-plugin-cartographer').then((m) =>
        m.cartographer({ root: path.resolve(import.meta.dirname) }),
      ),
      import('@replit/vite-plugin-dev-banner').then((m) => m.devBanner()),
    ])
  : [];

export default defineConfig({
  base: basePath,
  plugins: [react(), tailwindcss(), ...replitPlugins],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
    dedupe: ['react', 'react-dom'],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, 'dist/public'),
    emptyOutDir: true,
  },
  server: {
    port,
    strictPort: true,
    host: '0.0.0.0',
    allowedHosts: true,
  },
  preview: {
    port,
    host: '0.0.0.0',
    allowedHosts: true,
  },
});
