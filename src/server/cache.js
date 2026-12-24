/* RoastPanel preview — src/server/cache.js
 * L2 response cache: LRU of 500 entries × 6 h (design doc §4.4). The browser keeps its own
 * L1 copy (localStorage) so a repeated request never reaches the server at all.
 */
export function createLru(cfg, now = () => Date.now()) {
  const map = new Map();

  function evictExpired() {
    const t = now();
    for (const [k, v] of map) {
      if (v.expires <= t) map.delete(k);
    }
  }

  return {
    get(key) {
      const hit = map.get(key);
      if (!hit) return null;
      if (hit.expires <= now()) {
        map.delete(key);
        return null;
      }
      // refresh recency
      map.delete(key);
      map.set(key, hit);
      return hit.value;
    },

    set(key, value) {
      if (map.size >= cfg.cacheEntries) {
        evictExpired();
        while (map.size >= cfg.cacheEntries) {
          const oldest = map.keys().next().value;
          map.delete(oldest);
        }
      }
      map.set(key, { value, expires: now() + cfg.cacheTtlMs });
    },

    size() {
      return map.size;
    },

    clear() {
      map.clear();
    }
  };
}
