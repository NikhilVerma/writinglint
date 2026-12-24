import { bindings, defineConfig } from 'cf/config';

// This Worker keeps its original internal name so the existing Cloudflare Workers
// Builds connection still deploys on every push. Public branding is SlopSift.
export default defineConfig({
  worker: {
    name: 'sloplint',
    compatibilityDate: '2026-07-18',
    entrypoint: 'worker.ts',
    assets: {
      notFoundHandling: '404-page',
      // Without this, legacy hosts would serve static files instead of redirecting.
      runWorkerFirst: true,
    },
    domains: [
      'slopsift.dev',
      'www.slopsift.dev',
      'models.slopsift.dev',
      // Legacy hosts stay attached only to issue permanent redirects.
      'sloplint.dev',
      'www.sloplint.dev',
      'models.sloplint.dev',
    ],
    env: {
      MODELS: bindings.r2({
        name: 'slopsift-models',
      }),
      ASSETS: bindings.assets(),
    },
  },
});
