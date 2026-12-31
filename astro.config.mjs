import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://samzhang.pages.dev',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap(), tailwind()]
});
