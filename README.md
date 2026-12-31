# REWIND — The Developer Time Capsule

**Public source review candidate, not a finished entrant-authored contest entry.** A cinematic documentary of 2026 with verified public-source research, editable story choices, interactive receipts, project museum, technical corrections, skills map and a local time capsule. No private correspondence, unsupported rank, password, token or private repo contents included.

## Run locally
Requirements: Node.js 24+ for built-in TypeScript tests and npm.

```sh
npm ci
npm run dev
```
Open the URL printed by Next.js (usually localhost:3000).

## Verify
```sh
npm test
npm run typecheck
npm run build
npm run start
```
Optional browser smoke: install Python Playwright and a compatible Chromium; run the candidate server on port 3097 and run:
```sh
CHROMIUM_PATH=/path/to/chromium python tests/browser_smoke.py http://127.0.0.1:3097
```

## Features
- Three entrant-selected acts: experiments to meaningful impact, achievements with public receipts and technical setbacks/corrections.
- Public GitHub merged-PR snapshot, reconciled counts and monthly chart.
- Searchable/filterable 18-entry public source museum, interactive correction receipts and skills map. No guessed proficiency percentages.
- Local source-grounded archive answers and documentary; optional server-side Gemini summaries. Gemini is disabled by default. The evidence-linked decision replay was verified against Gemini 3.5 Flash-Lite on a local production server; the public-source archive summary remains unverified live. No public AI service is deployed.
- Local letter save, reload, download and clear; no real encryption or time lock. Recap card PNG export includes public snapshot and private-draft label.
- Responsive layout, keyboard tabs, reduced-motion support, semantic source links.
- A data-approval gate and tests preventing private/unapproved/non-HTTPS records from leaving the server.

See ARCHITECTURE.md, CONTRIBUTING.md and TEST-RESULTS.md. The code is public for review; no live hosted app or contest submission is claimed.

## Hosted demo and contest submission — ONLY after entrant review and explicit authorization
1. Review each public evidence record, write authentic personal reflections and substantively own the final implementation; check DEV eligibility and rules and record AI disclosure.
2. Keep private letter data, credentials and unapproved content local/private. Use `.env.local` for server variables. The key is not required for local demo. If Gemini is authorized, set approved flags individually in `lib/archive.ts`, set `REWIND_AI_ENABLED=true` and `GEMINI_API_KEY` via environment configuration; use model `gemini-3.5-flash-lite` only after availability/free quota/terms verification. Free-tier inputs may be used to improve Google products. Never use private data.
3. Run the tests and review a real desktop/mobile preview. Remove the draft/noindex markers only after approval.
4. The source candidate is already available in this repository. Make truthful incremental contributions and do not overwrite unrelated repositories.
5. In Vercel, import that new repo as a Next.js project. Configure only necessary, approved server env vars. Select a suitable free plan, verify builds and demo interactions. Do not purchase services or expose keys.
6. Include the actual public GitHub URL and verified demo/screenshots in the DEV post, disclose AI assistance accurately, and have the entrant personally review and submit. No external action is authorized by this package.

## Disclosure
The AI assistant produced the first scaffold, research-backed draft implementation and tests under entrant direction. The entrant selected the three-angle narrative and is responsible for adding authentic personal reflections, actively reviewing and substantially authoring/altering code, validating public facts and deciding whether to submit. No claim of sole human authorship, contest eligibility completion, selection, or public hosted integration is made. The local Gemini replay verification demonstrates API functionality, not successful contest submission.

## Engineering decision replay
The replay is distinct from the archive's search: choose a hypothetical engineering decision based on the public OpenEnv grader correction or Clarify Windows/attribution PR, receive deterministic tradeoff feedback, and obtain an optional AI-generated 2027 practice exercise. These exercises are not reconstructions of historical events.

The provider payload contains only the fixed choice, public source metadata, and a hypothetical fixture seed; it never includes user-entered question text, letter contents, credentials, or private records. Server route accepts only valid fixed IDs and choice IDs, applies a 1 KiB body limit and local quota, and validates the response's exact evidence ID and bounded fields. Fallback is explicitly marked local. Citation validation does not establish that every generated sentence is correct; review AI output.

### Authorized live check (owner only)
After individually reviewing the public receipts, verify free-tier eligibility and no billing, put the existing key in a **server-only** environment variable (never paste into code or shell history), set `REWIND_AI_ENABLED=true`, and set `REWIND_REPLAY_APPROVED=cloudops,clarity54` only for approved sources. Restart locally. This example does not contain or display a key:

```sh
curl -sS -X POST http://127.0.0.1:3000/api/replay   -H 'Content-Type: application/json'   -d '{"id":"cloudops","choice":"contract","consent":true}'
```

A live result must show `mode: "gemini"`, bounded feedback/exercise and failure/pass criteria, with citations exactly ["cloudops"]. Local remains functional with no key, denied quota, invalid response, or timeout. Before enabling external AI publicly, impose provider-side quota and persistent rate-limiting; the process-local limiter is not a global serverless limit. Do not enable paid features or Google Search grounding. Official API: https://aistudio.google.com/api-reference/generate-content ; model pricing and data terms: https://aistudio.google.com/docs/pricing#gemini-3.5-flash-lite ; free-tier content may be used to improve Google's products.

## Licensing and provenance
Source code is an AI-assisted entrant review candidate. No open-source license is granted by this archive; the prior package metadata's default ISC label was removed pending an informed owner decision. Dependencies keep their own licenses. The app uses original CSS/geometry, system font stacks and linked factual summaries of public source records; it does not redistribute repository code, photos, music, or external recordings. Source links are evidence links, not a claim of ownership.

Before any contest release, the entrant must review these facts and sources, contribute substantively, document their original work and AI assistance, and authorize the final package. Keep all existing provenance, local-only capsule and noindex protections until that review.

### Replay coaching quality upgrade
A practice response must provide four distinct bounded text fields: `feedback`, `exercise`, `failCriteria`, and `passCriteria`, plus the exact source citation. The provider receives a hypothetical fixture seed, not the local feedback or exercise. The app rejects exact normalized echoes of its deterministic baseline and validates separate before/after criteria. This is a structural quality check, not proof of factual correctness or that the generated exercise has been executed. Review AI output before acting.

When the route returns `mode: "local"`, its optional `fallbackReason` is a bounded diagnostic category (e.g. `disabled`, `source-unapproved`, `provider-rate-limit`, `provider-timeout`, `provider-json`, `provider-invalid`, or `provider-echo`), never the upstream error body, request data or credential. No provider requests in automated tests; the route is tested against a controlled mock.

## Local live verification (2026-12-31)
The production-localhost HTTP route was tested on Windows against Gemini 3.5 Flash-Lite using an existing verified free-tier key, at executable commit [`c20cccd1afc8258f4d4f3557acadf9fcbea4fcd0`](https://github.com/Afnan-0206/rewind-2026/commit/c20cccd1afc8258f4d4f3557acadf9fcbea4fcd0). Both approved replay cases returned distinct, structured Gemini practice feedback with exact source citations and explicit before/after criteria. A provider HTTP failure returned the local fallback, and requests without consent returned local output. See [TEST-RESULTS.md](TEST-RESULTS.md). The service is off by default; no credentials or private identifiers were saved, and no public AI-enabled deployment or contest submission was made.

## Local demo screenshots
These archived screenshots are authentic local-production browser captures of the earlier dark design. The current source uses a redesigned light editorial yearbook; updated visuals appear below. The replay captures show **local deterministic feedback**, not a live Gemini response:

- [Desktop landing](docs/screenshots/rewind-desktop-hero.png) · [Mobile landing](docs/screenshots/rewind-mobile-hero.png)
- [Desktop engineering replay](docs/screenshots/rewind-desktop-replay-local.png) · [Mobile engineering replay](docs/screenshots/rewind-mobile-replay-local.png)

## Editorial redesign
A warm ivory and ink design pairs serif headlines with a restrained rust accent, forest yearbook cover, paper archive tables, clear replay criteria, visible mobile navigation and a matched exported recap. Backend routes, source records, consent gates and private-draft disclosure remain unchanged.

### Current editorial design screenshots
Actual local-production captures of the redesigned executable [`c3df7d2af284105fbc5ab1506ca0a42272afc619`](https://github.com/Afnan-0206/rewind-2026/commit/c3df7d2af284105fbc5ab1506ca0a42272afc619), with external AI disabled. Replay screenshots explicitly show **local deterministic** practice feedback, not live Gemini output.

- [Desktop yearbook cover](docs/screenshots/editorial/rewind-desktop-editorial-hero.png) · [Mobile yearbook cover](docs/screenshots/editorial/rewind-mobile-editorial-hero.png)
- [Public receipt statistics](docs/screenshots/editorial/rewind-desktop-editorial-stats.png) · [Timeline chapters](docs/screenshots/editorial/rewind-desktop-editorial-timeline.png)
- [Desktop practice replay](docs/screenshots/editorial/rewind-desktop-editorial-replay.png) · [Mobile practice replay](docs/screenshots/editorial/rewind-mobile-editorial-replay.png)
