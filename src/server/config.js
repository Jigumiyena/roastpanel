/* RoastPanel — src/server/config.js
 * Server configuration is env-driven. No secret ever lives in code:
 *   - BEDROCK_REGION / BEDROCK_MODEL_ID are injected by the Amplify Gen 3 Bedrock integration
 *     (`aws amplifygen3 integration connect bedrock --name apac-nova-micro --app roastpanel
 *      --env preview --arn arn:aws:bedrock:ap-southeast-2:255330795292:inference-profile/apac.amazon.nova-micro-v1:0`)
 *   - AWS credentials come from the Amplify execution role at runtime (fromNodeProviderChain).
 * Tunables below have safe defaults; `DAILY_BEDROCK_CAP=400` and `BEDROCK_RPM=20` follow the
 * account's APAC Nova Micro cross-region quota (20 requests/min) and the integration plan §4.4.
 */
export function readConfig(env = process.env) {
  const num = (v, d) => {
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : d;
  };
  const temp = Number(env.BEDROCK_TEMPERATURE);
  return {
    // Deployment-agnostic identity: the same build serves production and preview.
    // APP_ENV / APP_VERSION are optional overrides; the defaults describe the live build.
    version: env.APP_VERSION || '0.3.0',
    mode: env.APP_ENV || 'production',
    bedrockRegion: env.BEDROCK_REGION || '',
    // BEDROCK_MODEL_ID is set when the integration pins a model (--arn); AI_MODEL_ID is the manual fallback.
    bedrockModelId: env.BEDROCK_MODEL_ID || env.AI_MODEL_ID || '',
    // --- limits (design doc §4.4) ---
    perIpHits: num(env.RATE_LIMIT_PER_IP_10MIN, 12),
    perIpWindowMs: 10 * 60 * 1000,
    globalRpm: num(env.GLOBAL_RPM, 30),
    bedrockRpm: num(env.BEDROCK_RPM, 20),
    dailyBedrockCap: num(env.DAILY_BEDROCK_CAP, 400),
    cacheEntries: num(env.CACHE_MAX_ENTRIES, 500),
    cacheTtlMs: num(env.CACHE_TTL_MS, 6 * 60 * 60 * 1000),
    timeoutMs: num(env.BEDROCK_TIMEOUT_MS, 12000),
    maxOutputTokens: num(env.BEDROCK_MAX_OUTPUT_TOKENS, 900),
    temperature: Number.isFinite(temp) ? temp : 0.8,
    ipSalt: env.IP_HASH_SALT || 'roastpanel-ip-salt',
    maxRoastChars: 2000,
    maxFinePrintChars: 4000
  };
}
