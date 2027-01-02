# Portfolio P2 engineering roadmap

[Setup and current behavior](README.md) · [Live application](https://ishank-portfolio-p2.vercel.app/) · [API health](https://ishank-portfolio-p2.vercel.app/api/health)

Use the command deck to explain real project decisions and retain a reliable contact path. The milestones below concern the React portfolio and FastAPI inbox. The existing Express process only serves assets.

## Phase 1 · Immediate hardening and technical debt

- [x] Replace the production-readiness percentage in `client/src/components/CommandDeck.tsx` with a label that describes the actual display setting. Add a keyboard-controlled tab sequence, stable panel IDs and an accessible name for the meter.
- [x] Validate links in `client/src/data/profile.ts` and attach provenance to résumé metrics. Display the dataset, split and measurement date when a benchmark has supporting evidence. Keep unsupported results out of comparison views.
- [x] In `client/src/components/Inbox.tsx`, distinguish invalid input, rate limiting and service outages. In `inbox/main.py`, return a bounded retry interval when limits apply. Preserve unsent text and maintain a working email alternative.

**Acceptance** — A keyboard-only user can change all three modes, read the active description and submit the form. Simulated 422, 429 and 503 responses each give a useful recovery action without erasing the draft.

**Phase 1 verification** — The deck now supports arrow keys, Home and End. The profile excludes accuracy figures without provenance. Run the database tests in `inbox/test_inbox.py` to check submission limits.

## Phase 2 · Production infrastructure and CI/CD

- [x] Build a multi-stage Dockerfile with Corepack and the locked pnpm workspace. Copy `dist/public/` into the Python runtime. Use Docker Compose with PostgreSQL and a disposable schema for browser tests. Keep Express as a separately tested static preview.
- [x] Add GitHub Actions for formatting, `pnpm check`, `pnpm build`, Python linting, inbox integration tests and keyboard smoke tests. Check that the release contains the compiled assets and that API errors cannot return the Express index page.
- [x] Deploy the combined service to a Vercel preview with its own Neon credentials. Test the profile links, tab controls, send and withdrawal. Retain the previous application build and compatible database schema for rollback.

**Acceptance** — Breaking a tab relationship or replacing an API response with HTML fails CI. A clean Compose launch and Vercel preview pass identical inbox checks.

**Phase 2 verification** — The locked client, static preview checks, inbox container and keyboard browser test passed. A protected preview accepted a synthetic message and confirmed withdrawal. Production tabs passed mobile Chrome verification.

## Phase 3 · Observability and benchmarking

- [ ] Add structured request events for build ID, route, latency, database wait time and status. Monitor the advisory lock around inbox insertion under concurrent submissions. Omit personal fields, receipts and request bodies.
- [ ] Run a repeatable mobile interaction trace for switching modes and filtering focus. Measure input-to-paint latency and layout shifts with motion enabled and reduced. Benchmark a burst of test submissions near the per-address limit and verify the retained row count.

**Acceptance** — Publish p50 and p95 timings and a keyboard test report for each release candidate. A fifth retained message for one address within an hour returns 429. A withdrawal restores capacity under the current policy.

## Phase 4 · Advanced feature expansion

- [ ] Link each mode to a curated project case study with its architecture, limitations and a reproducible evaluation. Replace decorative intensity with a selector over recorded workloads where measurements exist.
- [ ] Add a comparison view for two compatible runs. Show the revision, hardware, dataset and sample count beside the result. Allow visitors to link directly to a project and selected mode.

**Acceptance** — A shared link restores the right case study on a narrow screen. Incompatible runs display their differences and never produce a misleading percentage improvement.
