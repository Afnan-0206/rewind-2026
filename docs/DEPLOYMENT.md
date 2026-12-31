# Deployment evidence

Verified December 31, 2026 (IST). This is the AI-assisted review candidate; it is not a claim of entrant authorship, submission, or final approval.

- **Cloudflare Worker:** https://rewind-2026.2102508519.workers.dev/
- **Render origin:** https://rewind-2026-64by.onrender.com/
- **Deployed app commit:** [e553872](https://github.com/Afnan-0206/rewind-2026/commit/e5538720d78c58e1eaa2cec0362090a369f7996a), including editorial redesign and screenshot evidence.
- **Render:** free Node web service, branch main, Node 26.15.1, `npm ci && npm run build`, `npm run start`, PORT 10000. First deploy completed in 33.3 seconds; zero vulnerabilities in npm install audit at build time.
- **Cloudflare:** free Worker, active version 6ddc351d (short ID). It forwards to the fixed Render HTTPS origin. It is not a second Next.js runtime or a static Pages site.

Both URLs served the redesigned frontend in Chrome. Requests to the public Cloudflare URL returned home 200, CSS 200, JS 200, archive POST 200 with snapshot citation and replay POST 200 for both scenarios, with explicit disabled / consent-required fallback. Archive and replay returned Cache-Control: no-store. A POST to the homepage was rejected with 405. These are smoke tests, not a full production security/load audit. No Gemini key is deployed; the two live Gemini responses were tested locally as documented in [TEST-RESULTS.md](../TEST-RESULTS.md). The Render free instance may spin down on inactivity, with a substantial cold start. No payment method added or paid plan selected.

## Reproduce the edge configuration

Render hosts the application and server APIs; create a free Cloudflare Worker and replace the starter source with the following. No API credentials, external model calls or user-controlled upstream URL are required. Change the fixed origin only if deploying an equivalent app elsewhere.

```javascript
// REWIND: fixed-origin edge gateway; Next.js and both APIs run on Render.
const ORIGIN = 'https://rewind-2026-64by.onrender.com';
const API = new Set(['/api/archive', '/api/replay']);
export default {
  async fetch(request) {
    const incoming = new URL(request.url);
    const method = request.method;
    if (!['GET', 'HEAD', 'POST'].includes(method) || (method === 'POST' && !API.has(incoming.pathname))) {
      return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD, POST', 'Cache-Control': 'no-store' } });
    }
    const target = new URL(ORIGIN);
    target.pathname = incoming.pathname;
    target.search = incoming.search;
    const headers = new Headers();
    for (const name of ['accept', 'accept-language', 'content-type', 'if-none-match', 'if-modified-since', 'range', 'rsc', 'next-router-state-tree', 'next-router-prefetch', 'next-url']) {
      const value = request.headers.get(name);
      if (value !== null) headers.set(name, value);
    }
    try {
      const upstream = await fetch(target, { method, headers, body: method === 'POST' ? request.body : undefined, redirect: 'manual' });
      const outgoing = new Headers(upstream.headers);
      outgoing.delete('set-cookie');
      if (method === 'POST' || API.has(incoming.pathname)) outgoing.set('Cache-Control', 'no-store');
      const location = outgoing.get('location');
      if (location) {
        const dest = new URL(location, target);
        if (dest.origin === ORIGIN) outgoing.set('location', incoming.origin + dest.pathname + dest.search + dest.hash);
      }
      return new Response(upstream.body, { status: upstream.status, headers: outgoing });
    } catch {
      return new Response('REWIND is waking up. Please retry in a minute.', { status: 503, headers: { 'Cache-Control': 'no-store', 'Retry-After': '60' } });
    }
  }
};
```
