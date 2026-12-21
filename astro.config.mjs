import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Read from environment variables — set these when deploying to a subpath
// e.g. BASE_PATH=/repo-name for GitHub Pages project sites
const SITE_URL = process.env.SITE_URL || 'https://sumonmal009.github.io';
const BASE_PATH = process.env.BASE_PATH ?? '';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH === '' ? '/' : BASE_PATH,
  output: 'static',
  integrations: [
    mdx(),
    sitemap(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  // Ensure clean static HTML output — no server-side processing required
  build: {
    format: 'directory',
  },
});
