import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import r2IncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache';

export default defineCloudflareConfig({
  // Default to in-memory cache. Once you bind an R2 bucket as
  // NEXT_INC_CACHE_R2_BUCKET in wrangler.jsonc, this will use it
  // for ISR + Data Cache. Safe to leave as-is for static-only.
  incrementalCache: r2IncrementalCache,
});
