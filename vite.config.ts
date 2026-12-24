import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `--mode single` genera un único HTML para compartir vistas previas.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: mode === 'single' || mode === 'comparar' ? [viteSingleFile()] : [],
  build: { outDir: { single: 'dist-single', comparar: 'dist-comparar' }[mode] ?? 'dist', chunkSizeWarningLimit: 900, rollupOptions: mode === 'comparar' ? { input: 'comparar.html' } : {} },
}));
