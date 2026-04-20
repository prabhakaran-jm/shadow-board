# Learner Profile

## Who They Are
A builder who explores product ideas and ships small web apps using AI tools. Day-to-day: product exploration, working with AI tooling, shipping things that feel practical rather than flashy. Came to this hackathon to fix a real pain point — can get AI to build fast, but projects become messy and hard to trust when iterating later. Wants a repeatable planning process that turns planning instincts into a deliberate workflow.

Arriving with a specific project idea: **Shadow Board** — an AI decision-review tool for founders, PMs, and small teams. User enters a business/product decision, app generates a structured panel of stakeholder viewpoints showing risks, tradeoffs, disagreements, and a final recommendation. Motivation: AI helps generate ideas but rarely challenges them; bad decisions cost time, money, and focus.

Desired MVP flow: enter a decision → choose a board preset → generate 5 stakeholder reviews → see consensus and conflict → receive a final decision brief.

Stated constraints: tight scope, no auth, no database unless truly needed, finishable in one hackathon session.

## Technical Experience
**Experience level:** Intermediate-to-strong on web product work. Comfortable building and shipping small web apps end-to-end.

**Languages and frameworks (comfortable):**
- TypeScript, JavaScript
- React, Next.js
- Tailwind CSS
- Basic Node.js backend patterns
- Simple REST-style API routes

**Default stack choices:**
- Next.js for speed, TypeScript for structure, Tailwind for UI
- Local state first, minimal backend
- No database unless persistence is truly required

**Build style:**
- Starts with one clean user flow
- UI first, AI features added after structure is in place
- Avoids "whole app in one shot" — prefers focused edits on single components/routes
- Keeps code simple enough to hand-edit later

**AI coding agent experience:**
- ChatGPT — planning, debugging, code generation
- Claude — reasoning, writing, structured planning
- Uses AI for brainstorming → scaffolding → focused edits in that order
- Intentional about not asking for too much at once to avoid messy output

**Wants to explore during this build:**
- Best ways to enforce JSON-shaped AI responses
- Lightweight validation patterns for AI output
- Prompt design for distinct-but-consistent stakeholder voices
- Keeping the app simple while making output feel polished and credible

**Calibration note:** Don't over-explain basics. Do engage with tradeoffs and architectural reasoning — that's what they came for. Treat them like a strong IC looking to level up their process discipline.

## Learning Goals
Beyond a working Shadow Board MVP, they want to walk away with:
- Spec-driven development as a real habit, not just a one-time exercise
- Stronger requirements and acceptance criteria
- Cleaner context management between build steps
- More reliable structured outputs from AI
- Making architecture decisions earlier and on purpose, instead of improvising
- Planning docs they can reuse as templates on future projects
- A small but polished MVP with code they can actually understand post-generation

The implicit goal: convert existing planning instincts into a deliberate, repeatable workflow.

## Creative Sensibility
**Strong, coherent aesthetic signals — use these.**

**Taste:**
- Calm, clear, intentional interfaces
- Strong hierarchy, generous spacing, obvious next steps
- Serious without being heavy
- Tools that help people think better — not flashy dashboards

**Admires:** Notion (turns complexity into something navigable), Linear (clarity, restraint, focus), Apple Notes (stays out of the way), structured chat interfaces.

**Visual preferences:**
- Dark, clean interfaces
- Strong typography
- Minimal color used on purpose
- Cards and sections that make scanning easy
- "Editorial" polish over "enterprise dashboard"

**Avoid:**
- Cluttered analytics screens, too many charts, too many controls
- Gimmicky or overly playful touches
- Fake futuristic AI aesthetics

**The feeling to chase for Shadow Board:** "A well-designed decision room, not a generic AI dashboard." Thoughtful, composed, sharp, credible — something that helps the user slow down and think clearly.

**Apply this in /scope and /spec when making layout, typography, and component choices.**

## Prior SDD Experience
Has planning instincts but not a disciplined end-to-end SDD practice.

**Has done before:** Quick READMEs before building, sketching user flows, listing features/non-goals, breaking work into small steps, using AI to refine ideas pre-build.

**Has not done consistently:** Treating scope / requirements / spec / checklist as separate artifacts, keeping those docs as a living source of truth, making architecture decisions clearly before implementation, following a repeatable planning workflow start-to-finish.

**Self-described pattern:** Get excited → light planning → build quickly → figure out structure as they go. Recognizes this causes scope creep, accidental architecture, and AI output drift.

**Calibration for /reflect:** Skip the "what is SDD" level questions. Focus quiz and reflection on the distinctions between artifacts (scope vs requirements vs spec), when each is "good enough," and how they'd apply the workflow on their next project. They want clarity on *where the line is* for each document, not an intro to the concepts.
