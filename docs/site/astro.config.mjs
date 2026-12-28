import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://filipgutica.github.io',
  base: '/devps',
  output: 'static',
  trailingSlash: 'always',
  integrations: [react()],
});
