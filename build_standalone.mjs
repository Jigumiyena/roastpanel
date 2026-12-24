/* RoastPanel v0.3 — build_standalone.mjs
 * Inlines styles.css + copy.js + personas.js + engine.js + app.js into one HTML file
 * so it can be opened by double-click (file://) with zero server.
 *   node build_standalone.mjs
 * Output: dist/roastpanel-standalone.html (override with OUT=/path/file.html)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = process.env.OUT ? path.resolve(process.env.OUT) : path.join(__dirname, 'dist', 'roastpanel-standalone.html');

let html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');
html = html.replace('<link rel="stylesheet" href="styles.css">', '<style>\n' + css + '\n</style>');

for (const f of ['copy.js', 'personas.js', 'engine.js', 'app.js']) {
  const src = fs.readFileSync(path.join(__dirname, f), 'utf8');
  if (src.includes('</script')) throw new Error(f + ' contains </script');
  const tag = '<script src="' + f + '"></script>';
  if (!html.includes(tag)) throw new Error('script tag not found: ' + tag);
  html = html.replace(tag, '<script>\n/* ---- ' + f + ' ---- */\n' + src + '\n</script>');
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, html);
console.log('wrote', OUT, (fs.statSync(OUT).size / 1024).toFixed(1) + 'KB');
