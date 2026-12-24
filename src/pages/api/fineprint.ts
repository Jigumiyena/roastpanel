// RoastPanel preview — POST /api/fineprint
// Body: { text: string (<= 4000 chars), lang?: 'en'|'ko', spice?: 1..4, beep?: boolean, regional?: boolean, usesAI?: boolean }
import type { APIRoute } from 'astro';
import { handleFinePrint } from '../../server/pipeline.js';

export const prerender = false;

function clientIp(request: Request, ctx: { clientAddress?: string }): string {
  const xff = request.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim();
  const real = request.headers.get('x-real-ip');
  if (real) return real.trim();
  try {
    if (ctx && ctx.clientAddress) return ctx.clientAddress;
  } catch {
    /* not available in this runtime */
  }
  return 'unknown';
}

export const POST: APIRoute = async (ctx) => {
  let body: unknown = null;
  try {
    body = await ctx.request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, source: 'local', error: 'invalid_json' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
    });
  }
  const res = await handleFinePrint({ body, ip: clientIp(ctx.request, ctx) });
  return new Response(JSON.stringify(res.body), { status: res.status, headers: res.headers });
};

export const GET: APIRoute = () =>
  new Response(JSON.stringify({ ok: false, source: 'local', error: 'method_not_allowed' }), {
    status: 405,
    headers: { 'Content-Type': 'application/json; charset=utf-8', Allow: 'POST', 'Cache-Control': 'no-store' }
  });
