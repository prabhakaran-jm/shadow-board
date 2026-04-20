# Shadow Board

**Shadow Board does not decide for you. It shows you where the decision is weak, what it depends on, and what you need to learn before you commit.**

A single-session web app that pressure-tests a business or product decision against five fixed stakeholder perspectives — **Product Lead, Engineer, Designer / User Advocate, Growth Lead, Skeptic** — and closes with a four-part Decision Brief that names the real tradeoff, the load-bearing assumption, what needs validation, and how to reframe the decision. No verdict.

## Why it exists

Founders, PMs, and small teams routinely make ambiguous, high-stakes calls under time pressure. Most AI tools validate direction instead of challenging it. Shadow Board is built to surface blind spots, tradeoffs, disagreement, and hidden risk before the user acts — and to leave the final judgment with them.

## How to run locally

```bash
git clone <repo-url>
cd shadow-board
npm install
cp .env.example .env.local
# edit .env.local and set OPENAI_API_KEY=sk-...
npm run dev
```

Then open http://localhost:3000.

## Environment variables

- `OPENAI_API_KEY` — required. Server-only. Never prefixed with `NEXT_PUBLIC_`.

## Live demo

*Deployed URL will be added after Vercel deploy.*

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS · OpenAI SDK (`gpt-5.4-mini` with strict structured outputs) · Zod v4

## Built through spec-driven development

This project was built using a spec-driven workflow. The full planning trail lives in [`docs/`](./docs):

- [`docs/scope.md`](./docs/scope.md) — product identity, "done" definition, explicit cuts
- [`docs/prd.md`](./docs/prd.md) — operationalized behaviors and copy
- [`docs/spec.md`](./docs/spec.md) — technical blueprint
- [`docs/checklist.md`](./docs/checklist.md) — sequenced build plan

[`process-notes.md`](./process-notes.md) captures the conversation history behind each artifact.

Built for the Devpost Learning Hackathon.
