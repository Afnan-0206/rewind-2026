# Private candidate verification — 2026-12-31 (IST)

Tested locally only with Node.js 24.24.0, Next.js 16.5.3 and Chromium.

- `npm test`: **5/5 pass**. Count reconciliation; unique candidate records; no approval for external data transfer; grounded source search; approved/public/HTTPS evidence gate; field stripping.
- `npm run typecheck`: **pass**, strict TypeScript.
- `npm run build`: **pass**, optimized static home and dynamic archive POST route.
- Production server smoke: **desktop pass**, 1440px. Page renders, chapter keyboard interaction, evidence filtering and source selection, correction selection, local Q&A, documentary generation, API fallback with explicit consent but no approvals/key, invalid task and oversized request responses, letter save/reload/download/clear, valid PNG export, no JS page errors, no horizontal overflow.
- Production server smoke: **mobile pass**, 390px. Main content renders, chapter selection works, no horizontal overflow.
- Captured desktop and mobile screenshots of the actual private review candidate. The source archive excludes these generated screenshots and dependencies; screenshots are separate handoff files.

**Not verified:** live Gemini provider response/availability/cost, real public deployment, full screen-reader audit, contest eligibility completion, personal reflections or public publication approval. No GitHub login nor Vercel CLI was available in the test environment; no public repo/deployment attempted. External AI is intentionally disabled and public-source content approval flags remain false. Snowflake and Solana were not integrated.

## Release review update (2026-12-31)
- 9 deterministic Node tests passed, including fixed practice replay choices, explicit per-source approval, invalid choice rejection and strict output citations.
- TypeScript check passed; Next.js 16.5.3 optimized production build passed with /api/archive and /api/replay.
- Actual production server Chromium smoke passed (1440px desktop and 390px mobile). Tested keyboard chapters, museum search, failure archive, local documentary/questions, decision replay choice and provider-disabled coaching fallback, valid/invalid replay API calls, local save/reload/download/clear, PNG export, and setup viewport bounds. No desktop JS errors.
- External Gemini was disabled; no credentials or real provider calls, external AI claim or successful hosted deployment. API schema is documented; live result remains subject to explicit owner approval and provider eligibility.
- Publication, owner authorship/reflection review, public rate limiting and license approval remain outside this artifact.

## Replay coaching quality revision
- 11/11 Node tests passed, including a mock-provider route suite covering consent, source approval, successful new structured coaching, normalized echo, malformed JSON, upstream 429 and per-process quota.
- TypeScript and optimized Next.js build passed. Actual Chromium desktop and mobile walkthrough passed, with the new failure/pass criteria and provider-disabled fallback route tested.
- No real API key or live provider request used in this verification. Live model output review remains a separate step.
