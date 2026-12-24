// RoastPanel preview — GET /api/health
// Reports whether the Bedrock integration env is present and the live limit counters.
// Never calls Bedrock itself.
import type { APIRoute } from 'astro';
import { handleHealth } from '../../server/pipeline.js';

export const prerender = false;

export const GET: APIRoute = async () => {
  const res = await handleHealth();
  return new Response(JSON.stringify(res.body), { status: res.status, headers: res.headers });
};
