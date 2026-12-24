import { bindings, defineConfig } from 'cf/config';

// The WritingLint docs + demo site. .github/workflows/deploy.yml deploys it on every push to main.
// Astro builds the pages, vite.worker.config.ts bundles the Worker, `cf deploy --prebuilt` uploads both.
export default defineConfig({
  worker: {
    name: 'writinglint',
    compatibilityDate: '2024-11-01',
    // Runs only for paths that aren't a built file: /model/* and /ort/*.
    entrypoint: 'worker/index.ts',
    env: {
      ASSETS: bindings.assets(),
      // The parser (compact-int8/) and ONNX Runtime WASM (ort/). They stay out of Git:
      //   npx cf r2 buckets create --name writinglint-models
      //   bash scripts/upload-model-to-r2.sh
      MODELS: bindings.r2({ name: 'writinglint-models' }),
    },
  },
});
