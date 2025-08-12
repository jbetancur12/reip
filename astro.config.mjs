import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://reip-ambulancias.com',
  integrations: [
    tailwind(),
    sitemap()
  ],
  output: 'static',
  adapter: cloudflare(),
  build: {
    inlineStylesheets: 'auto'
  }
});