// @ts-check
import { defineConfig, envField } from 'astro/config';

// User site (miracledoescode.github.io) is served from the domain root, so no `base`.
export default defineConfig({
  site: 'https://miracledoescode.github.io',
  env: {
    schema: {
      // Read only at build time (the Action passes its own GITHUB_TOKEN). Never shipped to the browser.
      GITHUB_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
});
