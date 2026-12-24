/* RoastPanel preview — src/server/limits.js
 * In-memory rate limits and daily cap (best effort per server instance).
 *   1. per IP hash : N requests per 10 minutes (default 12) — raw IPs are never stored
 *   2. global      : N requests per minute (default 30)
 *   3. Bedrock RPM : N model invocations per minute (default 20 — APAC Nova Micro quota)
 *   4. daily cap   : N Bedrock invocations per UTC day (default 400)
 * The clock is injectable so tests can advance time without waiting.
 */
export function createLimiter(cfg, now = () => Date.now()) {
  const ipHits = new Map();
  const globalHits = [];
  const bedrockHits = [];
  let dayKey = '';
  let dayCount = 0;

  function prune(arr, cutoff) {
    while (arr.length && arr[0] <= cutoff) arr.shift();
  }

  return {
    checkIp(ipHash) {
      const t = now();
      const arr = ipHits.get(ipHash) || [];
      prune(arr, t - cfg.perIpWindowMs);
      if (arr.length >= cfg.perIpHits) {
        const wait = arr[0] + cfg.perIpWindowMs - t;
        ipHits.set(ipHash, arr);
        return { ok: false, error: 'rate_limited', retryAfterSec: Math.max(1, Math.ceil(wait / 1000)) };
      }
      arr.push(t);
      ipHits.set(ipHash, arr);
      if (ipHits.size > 5000) {
        const oldest = ipHits.keys().next().value;
        ipHits.delete(oldest);
      }
      return { ok: true };
    },

    checkGlobal() {
      const t = now();
      prune(globalHits, t - 60000);
      if (globalHits.length >= cfg.globalRpm) return { ok: false, error: 'busy', retryAfterSec: 5 };
      globalHits.push(t);
      return { ok: true };
    },

    checkBedrockRpm() {
      const t = now();
      prune(bedrockHits, t - 60000);
      if (bedrockHits.length >= cfg.bedrockRpm) return { ok: false, error: 'model_busy', retryAfterSec: 3 };
      bedrockHits.push(t);
      return { ok: true };
    },

    checkDaily() {
      const t = now();
      const key = new Date(t).toISOString().slice(0, 10);
      if (key !== dayKey) {
        dayKey = key;
        dayCount = 0;
      }
      if (dayCount >= cfg.dailyBedrockCap) return { ok: false, error: 'daily_cap' };
      return { ok: true, used: dayCount };
    },

    consumeDaily() {
      dayCount += 1;
    },

    snapshot() {
      const t = now();
      prune(globalHits, t - 60000);
      prune(bedrockHits, t - 60000);
      const key = new Date(t).toISOString().slice(0, 10);
      const used = key === dayKey ? dayCount : 0;
      return {
        usedToday: used,
        remainingToday: Math.max(0, cfg.dailyBedrockCap - used),
        globalLastMinute: globalHits.length,
        bedrockLastMinute: bedrockHits.length
      };
    },

    reset() {
      ipHits.clear();
      globalHits.length = 0;
      bedrockHits.length = 0;
      dayKey = '';
      dayCount = 0;
    }
  };
}
