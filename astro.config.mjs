// @ts-check
import { defineConfig } from 'astro/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import node from '@astrojs/node';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://astro.build/config
export default defineConfig({
  site: 'https://jivishgy.com',
  vite: {
    ssr: {
      noExternal: ['@radix-ui/react-dropdown-menu'],
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
      dedupe: ['react', 'react-dom'],
    },
  },

  integrations: [react(), tailwind(), sitemap()],

  output: 'static',
  adapter: node({ mode: 'standalone' }),

  build: {
    assets: '_assets',
  },
});