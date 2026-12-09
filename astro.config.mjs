import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://uncrashableholdings.com',
  // /ifi is printed on the Continuity Scan rack cards.
  redirects: {
    '/ifi': '/diagnostics/ifi',
    '/diagnostics/continuity-stress-test': '/diagnostics/continuity-review',
  },
  // Astro 7's HTML compression drops the space before an inline link at a
  // line break ("through the<a>"). Keep the whitespace as written.
  compressHTML: false,
  // Astro 7 minifies CSS with Lightning CSS, which writes media queries as
  // (width<=480px). Safari before 16.4 ignores that form. Target Safari 14 so
  // the classic (max-width:480px) form is kept and older iPhones keep their
  // small-screen layout.
  vite: {
    build: {
      cssTarget: 'safari14',
    },
  },
  integrations: [sitemap()],
});
