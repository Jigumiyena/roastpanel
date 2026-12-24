// RoastPanel preview — Astro 5 SSR on AWS Amplify Gen 3.
// The static UI (index.html + classic scripts) lives in public/ and is served as-is;
// only the API routes under src/pages/api/* are rendered on demand (prerender = false).
import { defineConfig } from 'astro/config';
import amplify from '@aws-amplifygen3/adapter-astro';

export default defineConfig({
  output: 'server',
  adapter: amplify(),
  // host is pinned to a literal IP so the dev/build tooling never needs a DNS lookup for "localhost"
  server: { host: '127.0.0.1', port: 4321 },
  devToolbar: { enabled: false }
});
