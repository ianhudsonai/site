import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://ianhudson.dev',
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', pt: 'pt-BR' } },
      customPages: [
        'https://ianhudson.dev/llms.txt',
        'https://ianhudson.dev/llms-full.txt',
        'https://ianhudson.dev/resume.json',
        'https://ianhudson.dev/resume.txt',
        'https://ianhudson.dev/ai-index.json',
      ],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: { assetsInlineLimit: 0 },
  },
});
