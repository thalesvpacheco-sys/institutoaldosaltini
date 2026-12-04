// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Saída 100% estática para a Hostinger (LiteSpeed, lê .htaccess). Páginas em /pasta/index.html.
export default defineConfig({
  site: 'https://institutoaldosaltini.com.br',
  trailingSlash: 'always',
  // a prévia no claude.ai não aceita pastas com "_"
  build: { format: 'directory', assets: process.env.PREVIEW_ARTEFATO ? 'assets' : '_astro' },
  integrations: [sitemap({ filter: (p) => !p.includes('/404') })],
  prefetch: false,
});
