# Ishank Mishra Portfolio

**[Live Demo](https://ishank-portfolio-p2.vercel.app/) · [API health](https://ishank-portfolio-p2.vercel.app/api/health)**

The React portfolio uses a FastAPI contact service with a dedicated Neon PostgreSQL inbox. Build the client with `npm run build` after dependency installation. Copy the contents of `dist/public/` to `inbox/web/`. In `inbox/`, install `python -m pip install -r requirements.txt`, set a private server-side `DATABASE_URL` with TLS and run `python -m uvicorn main:app`. Visit `http://localhost:8000`. Deploy the prepared inbox directory with the FastAPI preset. Use a separate database per environment.

Only the database owner can list messages. In the Neon SQL editor, run `SELECT sent_at, name, email, message FROM inbox ORDER BY sent_at DESC`. The service sends no email. A sender may withdraw a submission before leaving the page. The next submission or health check clears messages older than 30 days. The form accepts four retained messages per address and 60 total per hour.


**[Redirect from Pages](https://ishank2301.github.io/Potfolio-P2/)**

The React and TypeScript client needs no environment variables. Use Node 22.12+ and pnpm. Run `pnpm install --frozen-lockfile`, `pnpm check`, then `pnpm build`. Publish the contents of `dist/public/` to the `gh-pages` branch. The Express server is optional for static hosting.


Resume-tailored AI/ML engineering portfolio for agentic AI, RAG systems,
fine-tuning, computer vision, and full stack AI products.

## Highlights

- 2026-style responsive UI with glassy navigation, motion, and dense content.
- Resume-backed data layer for skills, projects, achievements, links, and stats.
- Interactive AI command deck with selectable system modes and an intensity control.
- Project showcase for MediAgent, DeepReview-AI, chat-with-pdf-rag, LLM fine-tuning,
  and DBZ-Fighter.
- Production build served by a small Express static server.
- Resume links include GitHub, LinkedIn, Kaggle, and the live Netlify portfolio.

## Tech Stack

- React 19
- TypeScript
- Vite
- Framer Motion
- Lucide React
- Tailwind CSS tooling
- Express
- pnpm via Corepack

## Getting Started

```bash
corepack pnpm install
corepack pnpm dev
```

The dev server runs through Vite. If port `3000` is occupied, Vite will choose
the next available port.

## Useful Scripts

```bash
corepack pnpm check
corepack pnpm build
corepack pnpm preview
corepack pnpm start
```

## Project Structure

```text
client/
  index.html
  src/
    App.tsx
    index.css
    components/
      About.tsx
      CommandDeck.tsx
      Contact.tsx
      Hero.tsx
      Navigation.tsx
      Projects.tsx
      Skills.tsx
    data/
      profile.ts
server/
  index.ts
shared/
  const.ts
```

## Resume Alignment

The content is based on Ishank Mishra's resume:

- AI/ML engineer and full stack developer from Jaipur, India.
- Focus areas: LangChain, LangGraph, CrewAI, AutoGen, OpenAI APIs, RAG, QLoRA,
  FastAPI, React, Next.js, PostgreSQL, Docker, and AWS.
- Education: B.Tech in Computer Software Engineering, 2023-2027.
- Achievements include a top 10 national hackathon finish, 85%+ RAG answer
  accuracy, 92% CV validation accuracy, and Deloitte Data Analytics simulation.

## Verification

Current checks:

```bash
corepack pnpm check
corepack pnpm build
```
