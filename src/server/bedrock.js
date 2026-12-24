/* RoastPanel preview — src/server/bedrock.js
 * Amazon Bedrock (Nova Micro, APAC cross-region inference profile) via the Vercel AI SDK 7.
 * The Amplify Gen 3 Bedrock integration injects BEDROCK_REGION and BEDROCK_MODEL_ID; the
 * execution role supplies credentials through fromNodeProviderChain().
 * generateText: temperature 0.8, maxOutputTokens 900, 12 s AbortSignal, no retries (design §4.4).
 */
import { createAmazonBedrock } from '@ai-sdk/amazon-bedrock';
import { fromNodeProviderChain } from '@aws-sdk/credential-providers';
import { generateText } from 'ai';
import { readConfig } from './config.js';

export function isBedrockConfigured(cfg = readConfig()) {
  return Boolean(cfg.bedrockRegion && cfg.bedrockModelId);
}

let cached = null;
let cachedKey = '';

export function getModel(cfg = readConfig()) {
  const key = cfg.bedrockRegion + '|' + cfg.bedrockModelId;
  if (!cached || cachedKey !== key) {
    const bedrock = createAmazonBedrock({
      region: cfg.bedrockRegion,
      credentialProvider: fromNodeProviderChain()
    });
    cached = bedrock(cfg.bedrockModelId);
    cachedKey = key;
  }
  return cached;
}

export async function generateWording({ instructions, prompt, cfg, model }) {
  const c = cfg || readConfig();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), c.timeoutMs);
  try {
    const res = await generateText({
      model: model || getModel(c),
      instructions,
      prompt,
      temperature: c.temperature,
      maxOutputTokens: c.maxOutputTokens,
      abortSignal: controller.signal,
      maxRetries: 0
    });
    const usage = res.usage
      ? { inputTokens: res.usage.inputTokens, outputTokens: res.usage.outputTokens, totalTokens: res.usage.totalTokens }
      : null;
    return { text: res.text, usage, model: c.bedrockModelId };
  } finally {
    clearTimeout(timer);
  }
}
