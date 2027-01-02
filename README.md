# Ishank Mishra Portfolio

**[Live Demo](https://ishank-portfolio-p2.vercel.app/) · [API health](https://ishank-portfolio-p2.vercel.app/api/health)**

This React 19 and TypeScript portfolio presents five projects, technical skills and experience. The command deck illustrates agents, retrieval and tuning. Its intensity slider controls presentation only. The contact form is backed by FastAPI and PostgreSQL.

Use `client/src/data/profile.ts` for project links and profile details. The [former Pages URL](https://ishank2301.github.io/Potfolio-P2/) redirects to the live application.

## Next-stage engineering

[Engineering roadmap](ROADMAP.md)

1. **Hardening** — Make the command deck accessible and preserve failed contact submissions.
2. **Delivery** — Verify the pnpm client and database-backed inbox as a single release.
3. **Measurement** — Benchmark tab responsiveness and concurrent submissions.
4. **Expansion** — Turn each deck mode into an evidence-backed project case study.

## Run the full application

Use Node 22.12+ and the pinned pnpm version through Corepack. Run `corepack pnpm dev` for UI work. The optional Express server started by `corepack pnpm start` serves compiled files on the port selected by `PORT`, which defaults to 3000. The static preview does not provide the FastAPI inbox. For contact testing, use the combined build below with a dedicated PostgreSQL database and a Python virtual environment.

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm check
corepack pnpm build
python -c "import shutil; shutil.copytree('dist/public', 'inbox/web', dirs_exist_ok=True)"
cd inbox
python -m pip install -r requirements.txt
```

Set `DATABASE_URL` in the server environment to a private PostgreSQL connection with TLS. The account needs permission to initialize the inbox table and its index. Start `python -m uvicorn main:app` from the inbox directory and open [localhost on port 8000](http://localhost:8000). Use that exact hostname for the local form origin check.

## Verify the inbox

1. Check `GET /api/health` for a connected database. Use a disposable local database for tests.
2. Send a fictional message. Confirm one row in the private database using the query below.
3. Select **Withdraw message** before leaving the page. The one-time receipt stays in page memory. Verify that the row disappeared.

```sql
SELECT sent_at, name, email, message FROM inbox ORDER BY sent_at DESC
```

The server stores messages for owner review and sends no email. It accepts up to four retained messages per address and 60 overall per rolling hour. A daily Vercel cron at 03:00 UTC calls `/api/maintenance` to remove messages older than 30 days. Configure a random `CRON_SECRET` server-side. Health checks are read-only. Retries of unchanged drafts reuse a random withdrawal receipt held in page memory.

For a regression test, install HTTPX in the Python environment and set `TEST_DATABASE_URL` to a disposable PostgreSQL instance with schema creation rights. Run `python -m unittest test_inbox` in `inbox/` after the frontend build. Avoid putting personal data or receipts in logs.

## Release

Deploy a clean copy of `inbox/` including the freshly generated `web/` directory with the FastAPI preset on Vercel. Use separate server-side database settings for production, preview and development. Keep credentials outside the client bundle.

The Vite build writes client assets to `dist/public/`. `server/index.ts` implements the optional Express preview. The combined deployment serves the same static files and the contact API through `inbox/main.py`. Keep the Pages redirect intact when releasing updates.

## Project guide

- [Command deck](client/src/components/CommandDeck.tsx) controls mode selection and the visual meter.
- [Project cards](client/src/components/Projects.tsx) use profile data to render repository links.
- [Contact section](client/src/components/Contact.tsx) provides email and social links alongside the [inbox form](client/src/components/Inbox.tsx).

## Resume Alignment

The profile draws on Ishank Mishra’s résumé. Reported results belong to the individual projects.

- AI/ML engineer and full stack developer from Jaipur, India.
- Focus areas: LangChain, LangGraph, CrewAI, AutoGen, OpenAI APIs, RAG, QLoRA,
  FastAPI, React, Next.js, PostgreSQL, Docker, and AWS.
- Education: B.Tech in Computer Software Engineering, 2023-2027.
- Achievements include a top 10 national hackathon finish, and Deloitte Data Analytics simulation.

The profile hides résumé accuracy figures until a dataset, split and measurement date are available. Use Left, Right, Home and End to navigate the command deck.

## Phase 2 operations

Set POSTGRES_PASSWORD to a random alphanumeric local value. Run `docker compose up -d --build --wait app` then `docker compose --profile test run --build --rm browser`. Open http://localhost:8000. The local database is disposable and resets on shutdown. Stop with `docker compose down -v`.

CI builds the client from the lockfile, validates the release allowlist and exercises contact, withdrawal and browser behavior. Run `python checks/release.py release` after compiling to reproduce the combined artifact. The manual preview job uses GitHub environment preview, variables VERCEL_ORG_ID and VERCEL_PROJECT_ID and secret VERCEL_TOKEN. An authenticated local Vercel CLI can deploy the same release directory without a CI token.

Verify an isolated preview with a synthetic submission and withdrawal. Stage the same files with production environment settings and check health before aliasing. Promote the previous Vercel URL for rollback, retaining the compatible inbox schema. Restore a prior Pages artifact independently if applicable. Never include an environment file in the artifact.

### Verified delivery workflow

Run the workflow on the default branch. Dispatch builds a protected preview after tests pass. Select the promotion input only for a production release. The delivery job uses the same tested artifact, checks the preview, stages production without moving the alias, verifies readiness and promotes the candidate. Set VERCEL_PROJECT_ID and VERCEL_ORG_ID as GitHub variables and provide a scoped VERCEL_TOKEN secret through the selected preview or production environment. These credentials are unnecessary for pull-request checks. If a release must be reversed, promote the previous verified deployment with its compatible storage settings.
