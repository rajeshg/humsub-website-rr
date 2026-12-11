import { bindings, defineConfig, exports } from "cf/config"

// Migrated from wrangler.jsonc for @cloudflare/vite-plugin v2 (+ cf CLI deploys).
// wrangler.jsonc is kept for now as a rollback reference; cf ignores it.
export default defineConfig({
  worker: {
    name: "humsub-website-rr",
    compatibilityDate: "2025-04-07",
    compatibilityFlags: ["nodejs_compat", "enable_ctx_exports"],
    entrypoint: "./app/entry.worker.ts",
    workersDev: true,
    placement: { mode: "off" },
    observability: { enabled: true },
    env: {
      KV: bindings.kv({ id: "3f35c1ccd68f43a79e9fcbaecf376377" }),
      ASSETS: bindings.assets(),
      COUNTER_DO: bindings.durableObject({ worker: "humsub-website-rr", exportName: "Counter" }),
      YOUTUBE_API_KEY: bindings.secret(),
      REFRESH_EVENTS_PASSWORD: bindings.secret(),
    },
    exports: {
      Counter: exports.durableObject({ storage: "sqlite" }),
    },
  },
})
