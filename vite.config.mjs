import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcPath = path.resolve(__dirname, 'src');
const srcAliases = fs.readdirSync(srcPath, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() || entry.isFile())
  .map((entry) => ({
    find: entry.isDirectory()
      ? new RegExp(`^${entry.name}(?:/|$)`)
      : new RegExp(`^${path.parse(entry.name).name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:\\.[^/]+)?$`),
    replacement: entry.isDirectory()
      ? `${path.join(srcPath, entry.name)}/`
      : path.join(srcPath, entry.name),
  }));

export default defineConfig({
  optimizeDeps: {
    esbuildOptions: {
      loader: { '.js': 'jsx' },
    },
  },
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.js$/,
    exclude: [],
  },
  plugins: [react({
    include: /\.[jt]sx?$/,
    jsxRuntime: 'automatic',
  })],
  resolve: {
    alias: [{ find: '@', replacement: srcPath }, ...srcAliases],
  },
  server: {
    port: 3200,
  },
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
      },
    },
  },
});
