import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://uncrashableholdings.com',
  // /ifi is printed on the Continuity Scan rack cards.
  redirects: {
    '/ifi': '/diagnostics/ifi',
  },
  // Astro 7's HTML compression drops the space before an inline link at a
  // line break ("through the<a>"). Keep the whitespace as written.
  compressHTML: false,
  integrations: [sitemap()],
});
