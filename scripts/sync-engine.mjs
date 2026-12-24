/* RoastPanel preview — scripts/sync-engine.mjs
 * The deterministic engine (copy.js / personas.js / engine.js) is shared:
 *   - server-side: Astro API routes import it from src/engine/*.js
 *   - browser-side: the classic <script src="copy.js"> tags load it from public/
 * This script copies src/engine/*.js -> public/ so there is exactly one source of truth.
 * Runs automatically on `npm run dev` and on `prebuild` (before `astro build`).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const FILES = ['copy.js', 'personas.js', 'engine.js'];

for (const f of FILES) {
  const src = path.join(ROOT, 'src', 'engine', f);
  const dst = path.join(ROOT, 'public', f);
  fs.copyFileSync(src, dst);
}
console.log('[sync-engine] copied', FILES.join(', '), '-> public/');
