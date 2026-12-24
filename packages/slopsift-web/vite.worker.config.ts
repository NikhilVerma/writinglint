import { cloudflare } from '@cloudflare/vite-plugin';
import { defineConfig } from 'vite';

// Bundles worker.ts next to the finished Astro site, ready for `cf deploy --prebuilt`.
// Astro's own Cloudflare adapter drops a custom Worker when every page is static,
// which would lose the redirects, the markdown pages and the R2 model files.
export default defineConfig({
  publicDir: 'dist',
  plugins: [cloudflare()],
});
