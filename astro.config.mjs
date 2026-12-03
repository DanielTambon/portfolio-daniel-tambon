// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // troque pelo domínio final quando tiver um (usado nas URLs canônicas e de compartilhamento)
  site: 'https://daniel-tambon.vercel.app',
  i18n: {
    locales: ['pt', 'en', 'es', 'it', 'de', 'ja'],
    defaultLocale: 'pt',
    routing: { prefixDefaultLocale: false },
  },
  build: { inlineStylesheets: 'auto' },
});
