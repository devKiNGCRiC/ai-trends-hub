import { defineCloudflareConfig } from '@opennextjs/cloudflare'
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache'

// Every page is prerendered at build time and nothing revalidates, so the
// read-only Workers Static Assets cache is the right (and fastest) store.
// Without it, prerendered dynamic routes such as /notes/[slug] 404 on Workers.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
})
