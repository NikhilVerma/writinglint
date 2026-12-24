import { cloudflare } from '@cloudflare/vite-plugin';
import { defineConfig } from 'vite';

// Bundles worker/index.ts next to the finished Astro site, ready for `cf deploy --prebuilt`.
export default defineConfig({
  publicDir: 'packages/web/dist',
  plugins: [cloudflare()],
});
