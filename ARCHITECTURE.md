# REWIND private candidate: architecture

## Entrant-led narrative
The entrant chose all three story angles: experiments to real impact, achievements, and setbacks that made him better. This choice informs the three acts. The site treats sourced facts, editorial interpretation and personal reflection as separate layers.

## Components and data
- `app/page.tsx` and `components/rewind.tsx`: cinematic entry, 3-act interactive narrative, accessible tabs, source links, local letter, PNG recap.
- `components/archive.tsx`: public GitHub snapshot, filterable museum (18 public-source records), failure-to-learning evidence chains, skills map and local archive Q&A/documentary.
- `lib/archive.ts`: dated candidate facts gathered from public evidence on Dec 30, 2026. Counts are a point-in-time query, not live statistics. Every source is explicitly public but approval is pending.
- `lib/story.ts`: narrative copy and evidence type. The external AI gate strips unapproved, private, or non-HTTPS records and unrecognized fields.
- `app/api/archive/route.ts`: input-limited POST route with deterministic fallback. If the entrant approves individual public evidence, explicitly consents, enables the API, and provides a key, Gemini receives ONLY selected approved evidence, task type, and system prompt; never arbitrary question text, private letters, credentials or private sources. Unknown IDs or invalid JSON cause fallback. Global per-instance request limit and timeout are included; persistent deployment limiter recommended before public enabling.
- Local browser storage: capsule text persists only in this device/browser. It is not encrypted or truly time-locked. Download/clear manual controls. No blockchain.
- No Snowflake/Solana integrations: this candidate deliberately prioritizes evidence-grounded Google AI use; no sponsor claim until live integration is tested and documented.

## Entrant review before publication
1. Independently verify all sources, counts, dates, rights and personal claims. Candidate reflections are prompts, not attributed personal feelings.
2. Write the personal storyline and letter. Substantially implement/review code; record your changes/decisions and AI assistance honestly.
3. To enable Gemini, approve only specifically reviewed public records in `lib/archive.ts` and configure server env vars privately. Never commit the key. Verify official availability, free limits, data-use policy and response handling; test with a limited request, then disclose actual use. The source search is entirely local by default.
4. Before public launch, remove private-draft indicators and noindex headers only after owner review, privacy check, rules review and explicit publish approval. Do not blindly remove gates. Update share card disclosure and source date as needed.
5. For a real public deployment, configure persistent per-user rate limits and monitor cost. Use free tiers only, not automatic paid fallback.

## Source references
- [DEV rules](https://dev.to/page/new-year-2026-12-30-contest-rules)
- [General rules](https://dev.to/page/official-hackathon-rules)
- [AI-assisted DEV guidelines](https://dev.to/guidelines-for-ai-assisted-articles-on-dev/)
- [Gemini pricing](https://aistudio.google.com/docs/pricing#gemini-3.5-flash-lite)
- [Structured outputs](https://aistudio.google.com/docs/structured-output)

The private candidate is not a published submission, and AI-assisted scaffold/candidate authorship is recorded in CONTRIBUTING.md.

## Decision replay addition
`lib/replay.ts` defines fixed hypothetical choices derived from two linked source receipts; the deterministic fallback is always present. `app/api/replay/route.ts` accepts only scenario/choice IDs, rejects oversized or invalid inputs, gates external AI on consent, individually approved source IDs, and a server-only key. Requests carry only fixed public content; the returned evidence identifier must match the source, with bounded feedback and exercise strings. This offers practice-oriented coaching rather than a generic claim verifier. The model is constrained to Gemini 3.5 Flash-Lite; no external Search or other paid tools are used. Process-local four-per-minute limit is not distributed; external provider remains off by default.
- Replay quality gate: fixed fictional fixture seed, no baseline answer transmitted; enforce distinct bounded feedback/exercise/failure/pass criteria and exact citation, reject normalized baseline echoes; return coarse enumerated fallback reason only. Mock route tests confirm no request before consent/approval, provider success/failure branches, and quota enforcement.
