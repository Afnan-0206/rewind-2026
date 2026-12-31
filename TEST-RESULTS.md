# Private candidate verification — 2026-12-31 (IST)

Tested locally only with Node.js 24.24.0, Next.js 16.5.3 and Chromium.

- `npm test`: **5/5 pass**. Count reconciliation; unique candidate records; no approval for external data transfer; grounded source search; approved/public/HTTPS evidence gate; field stripping.
- `npm run typecheck`: **pass**, strict TypeScript.
- `npm run build`: **pass**, optimized static home and dynamic archive POST route.
- Production server smoke: **desktop pass**, 1440px. Page renders, chapter keyboard interaction, evidence filtering and source selection, correction selection, local Q&A, documentary generation, API fallback with explicit consent but no approvals/key, invalid task and oversized request responses, letter save/reload/download/clear, valid PNG export, no JS page errors, no horizontal overflow.
- Production server smoke: **mobile pass**, 390px. Main content renders, chapter selection works, no horizontal overflow.
- Captured desktop and mobile screenshots of the actual private review candidate. The source archive excludes these generated screenshots and dependencies; screenshots are separate handoff files.

**Not verified at this initial stage:** live Gemini provider response/availability/cost, real public deployment, full screen-reader audit, contest eligibility completion, personal reflections or public publication approval. No GitHub login nor Vercel CLI was available in the test environment; no public repo/deployment attempted. External AI is intentionally disabled and public-source content approval flags remain false. Snowflake and Solana were not integrated.

## Release review update (2026-12-31)
- 9 deterministic Node tests passed, including fixed practice replay choices, explicit per-source approval, invalid choice rejection and strict output citations.
- TypeScript check passed; Next.js 16.5.3 optimized production build passed with /api/archive and /api/replay.
- Actual production server Chromium smoke passed (1440px desktop and 390px mobile). Tested keyboard chapters, museum search, failure archive, local documentary/questions, decision replay choice and provider-disabled coaching fallback, valid/invalid replay API calls, local save/reload/download/clear, PNG export, and setup viewport bounds. No desktop JS errors.
- External Gemini was disabled; no credentials or real provider calls, external AI claim or successful hosted deployment. API schema is documented; live result remains subject to explicit owner approval and provider eligibility.
- Publication, owner authorship/reflection review, public rate limiting and license approval remain outside this artifact.

## Replay coaching quality revision (offline automated and browser tests)
- 11/11 Node tests passed, including a mock-provider route suite covering consent, source approval, successful new structured coaching, normalized echo, malformed JSON, upstream 429 and per-process quota.
- TypeScript and optimized Next.js build passed. Actual Chromium desktop and mobile walkthrough passed, with the new failure/pass criteria and provider-disabled fallback route tested.
- No real API key or live provider request used in this verification. Live model output review remains a separate step.

## Live Gemini replay verification — 2026-12-31 (IST)
Tested the executable revision [`c20cccd1afc8258f4d4f3557acadf9fcbea4fcd0`](https://github.com/Afnan-0206/rewind-2026/commit/c20cccd1afc8258f4d4f3557acadf9fcbea4fcd0) on Windows with a production build and localhost HTTP requests; 11/11 Node tests and optimized Next.js build/TypeScript checks passed. The authorized local test used an existing verified free-tier Gemini 3.5 Flash-Lite key, without activating billing or storing the key. No credential, raw upstream response, or private identifier is included here.

| Replay | Consent | Observed result |
| --- | --- | --- |
| CloudOps grader | false | Local response, `consent-required` |
| CloudOps grader | true | Gemini response, exact `cloudops` citation, distinct hypothetical fixture exercise: check response object, reject malformed score and validate schema; explicit failure/pass criteria |
| Clarify Windows CI | true | Local response with `provider-http` fallback, valid fields/citation |
| Clarify Windows CI (one retry after cool-off) | true | Gemini response, exact `clarity54` citation: execute CLI using script path with spaces on Windows and verify commit metadata preserves original author. Expected failure: missing file, unquoted path split or lost author. Expected pass: script succeeds and attribution is preserved. |

These are generated hypothetical practice exercises, not historical observations or proof their suggested tests were executed. Both Gemini responses were observed as distinct from the deterministic baseline. The local server was stopped after the test. Default configuration remains disabled; public rate-limit safeguards, hosted deployment, entrant review/substantive authorship and contest submission remain outside this verification.

## Editorial redesign verification — 2026-12-31 (IST)
After the entrant requested a lighter, more readable frontend, the AI-assisted visual redesign changed only CSS and the recap/landing UI; backend/API, evidence and local letter behavior were unchanged. Final run: 11/11 tests passed, TypeScript passed, Next.js optimized production build passed. Actual 1440px desktop/390px mobile Chromium walkthrough passed (keyboard chapter, evidence search, replay/offline fallback with failure/pass criteria, local capsule save/download/clear and PNG export), no horizontal overflow or desktop JS errors. The redesigned landing, timeline, chart and replay were captured and visually checked with external AI disabled. No public deployment or live provider call was part of this test.

The tested executable revision is [`c3df7d2af284105fbc5ab1506ca0a42272afc619`](https://github.com/Afnan-0206/rewind-2026/commit/c3df7d2af284105fbc5ab1506ca0a42272afc619). Six authentic local-production captures from this revision are preserved in [docs/screenshots/editorial](docs/screenshots/editorial). The earlier images remain in the historical screenshots folder. All current images are provider-disabled; the replay screenshots show local feedback rather than a live Gemini response. These captures do not establish hosted deployment or contest submission.
