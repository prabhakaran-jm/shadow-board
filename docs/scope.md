# Shadow Board

## Idea

Shadow Board is a single-session decision-review tool that generates a structured panel of stakeholder critiques for a business or product decision, then synthesizes the sharpest tensions and load-bearing assumptions — **without ever handing the user a verdict.**

**Product thesis (one line):** *Shadow Board does not decide for you. It shows you where the decision is weak, what it depends on, and what you need to learn before you commit.*

## Who It's For

**Primary user:** solo founders, product managers, and small startup teams making ambiguous strategy or execution decisions under time pressure.

**Concrete picture:** someone at 11pm on a Sunday who's about to greenlight a launch, pivot, pricing move, or build-vs-partner call — and wants a structured pressure-test before committing resources.

**The unmet need:** AI tools today help people *generate* ideas, but rarely *challenge* them well. Most AI output validates the user's direction instead of exposing its weaknesses. Shadow Board's job is to surface blind spots, tradeoffs, disagreement, and hidden risk before the user acts — and to leave the final judgment with the human.

**Job to be done:** *"Before I act on an important decision, I want a structured review from multiple viewpoints so I can make a clearer, more defensible choice."*

## Inspiration & References

**Product references (aesthetic & restraint):**
- [Linear](https://linear.app) — clarity, restraint, focus; gently shapes the user into good inputs without overtaking the interaction. Closest single reference.
- [Notion](https://notion.so) — turns complexity into something navigable; structured, readable, calm.
- Apple Notes — stays out of the way; quiet authority.

**Prose tone references:**
- [Stratechery (Ben Thompson)](https://stratechery.com) — the single closest reference for the output's prose register. Sharp, calm, editorial strategic analysis. If a Shadow Board review reads like Stratechery, we've nailed it.
- Amazon 6-pagers — dense narrative memo discipline, no bullets, no hedging. Reinforces "short, quotable, skimmable."
- Supreme Court opinions (as a mental model, not a visual reference) — majority opinion, concurrence, dissent; multiple credible voices disagreeing formally with clear reasoning. This is structurally what our five-voice panel is doing.

**Design energy:**
- Dark, calm, editorial; high-contrast typography
- Minimal accent color used with intent
- Generous spacing, strong hierarchy, clear scan paths
- **No cards, no charts, no panels, no fake-AI visuals.** The whole interface reads more like a decision memo than a dashboard.
- The feeling to chase: *"a well-designed decision room, not a generic AI dashboard."*

**Explicit anti-references:**
- Cluttered analytics dashboards
- Gimmicky or overly playful AI aesthetics
- "Chat transcript" feel
- Anything that reads like a prompt casino

## Goals

What the learner wants to walk away with beyond a working app:

- A polished, credible MVP where every element feels *intentional*
- A product whose identity is clearly **pressure-tester, not decider** — resisting the easy pull toward giving answers
- Reliable, structured AI outputs with distinct-but-consistent voices
- Reusable planning docs (scope, PRD, spec, checklist) that become templates for future projects
- Spec-driven development as a real habit, not a one-time exercise — and clarity on *where the line is* between each planning artifact

## What "Done" Looks Like

A single-page web app the user can demo end-to-end in under a minute:

1. **Input block (top of page).** Three short fields with strong example copy:
   - *What decision are you making?* (primary field — larger)
   - *What options are you weighing?*
   - *What feels most at stake?*
   
   Users are gently guided toward good inputs; free-form dumping is out. Example copy teaches by default without reading as a tutorial.

2. **One board: Product Strategy Board.** The selector UI can show Startup Launch Board and Hiring Board as "coming soon" for visible ambition, but only Product Strategy is wired up.

3. **Generate action.** A single button. No per-voice regenerate. The whole panel runs or not at all.

4. **Generation state.** Calm rotating status text — "*The panel is reviewing your decision… The Skeptic is testing your core assumption… The Engineer is weighing delivery complexity…*" The moment should feel like **deliberation**, not loading.

5. **Output: Five stakeholder reviews in one continuous editorial column** (no card borders). Each voice appears as a clearly headed section with:
   - Name + role header
   - A bold **position statement** as the lead line (quotable, sharp)
   - 3–5 sentences of dense supporting reasoning — no paragraphs, no filler
   
   **The five voices:**
   - **Product Lead** — user value, prioritization, whether this solves the right problem
   - **Engineer** — feasibility, complexity, speed-to-ship, maintenance cost, hidden execution mess
   - **Designer / User Advocate** — usability, friction, trust, where confusion will show up
   - **Growth / GTM Lead** — positioning, distribution, adoption, whether this is internally exciting but hard to sell
   - **Skeptic** — calm, sharp, hard to impress; surfaces load-bearing assumptions, second-order effects, weak evidence, false urgency. Not hostile. Not dramatic.

6. **Decision Brief (closing synthesis).** Visually the most important block on the page — larger type, distinct treatment, clear separator above. Opens with a label like **"Decision Brief."** Contains four parts, each structured and concise:
   - **The core tension** — what the real tradeoff is at the center of this decision
   - **The load-bearing assumption** — the belief the whole plan depends on, and what breaks if it's wrong
   - **What needs validation** — what evidence would reduce uncertainty, what to test before committing
   - **The decision, reframed** — one line; "*this decision is really about X, not Y*." **No verdict. No recommendation to act or not act.**

7. **Copy button** on the Decision Brief. One click copies a clean text version to clipboard. That's the entire share surface.

**Hero demo prompt** (used for build + demo tuning):
*"Should we launch our AI meeting assistant as a free Chrome extension before building the paid team dashboard?"*

This prompt was chosen because all five voices have distinct, earned angles on it, the tension is strategic rather than theatrical, and the audience pattern-matches instantly.

## What's Explicitly Cut

Every cut here was considered and made deliberately. These are the darlings we killed.

**Cut — two board presets:**
- Startup Launch Board and Hiring Board are out of MVP. Three presets would mean prompt-engineering 15 distinct voices (5 per board) and testing three separate demo narratives — multiplying the hardest technical risk rather than consolidating it. The selector can show both as "coming soon" for visible ambition, but neither is wired up.

**Cut — the final verdict:**
- No "ship it," "don't ship it," "choose option B." A verdict would undercut the product's entire thesis. If the panel decides, what was pressure-tested? The Decision Brief captures tension, assumption, and validation needs — then stops. The user makes the call.

**Cut — free-form input:**
- A single textarea was tempting for its low friction, but output quality would be hostage to input quality, and the demo would be one vague prompt away from falling flat. Structured input is gentle scaffolding, aligned with the "help people think clearly" thesis.

**Cut — export beyond copy:**
- PDF or markdown export is its own side-quest. Copy-to-clipboard captures ~90% of the share behavior with near-zero build cost.

**Cut — regenerate-one-voice:**
- Natural instinct when a voice lands weak, but it's a whole feature — extra UI, partial-state, edge cases. Cleaner discipline: one generate button, whole run or nothing. "The app should feel deliberate, not like a prompt casino."

**Cut — streaming generation:**
- Would be the strongest demo moment but adds real build work. Calm rotating status text ("The Skeptic is reviewing…") achieves the "deliberation, not loading" feel at a fraction of the cost. Streaming can come later.

**Cut — card-border aesthetic:**
- Cards are dashboard language. Editorial column with typography and spacing doing the separation work is the move; it flips the whole feel from dashboard to document.

**Cut — session persistence, auth, database, collaboration, file upload, history, external integrations.** Single-session only. Reload = fresh start. No accounts, no storage, no sharing beyond copy-to-clipboard. If persistence becomes truly necessary during build, we revisit — otherwise it's out.

## Loose Implementation Notes

Non-binding; /spec will tighten these.

**Stack instinct:** Next.js + TypeScript + Tailwind. Local state only. One API route that fans out to the LLM and returns the full structured board. No database unless something forces it.

**AI shape:**
- Single server-side call per generate, returning a **strict JSON schema** for all five reviews + the four-part Decision Brief
- Schema validation on the response (e.g., Zod) — reject and retry once if the output is malformed
- Voice distinction handled via **prompt engineering**: explicit persona cards with role, lens, 2–3 example lines, and anti-pattern list ("no 'it's important to note,' no 'overall,' no paragraph-length responses")
- Output discipline enforced in the system prompt: **3–5 sentences per voice**, **position statement first**, dense and skimmable
- Synthesis also disciplined — concise, serious, memo-tone, no rambling summary language

**UX to spec:**
- Dark theme by default, high-contrast type, generous spacing
- The Decision Brief block gets distinct visual weight (larger type, subtle background tint, clear separator, heaviest font weight on the page)
- Rotating status text during generation
- A single "Copy" control on the Decision Brief; no per-voice actions

**Things to pressure-test in /spec:**
- Exact typography scale and spacing that lands "editorial, not dashboard"
- Example copy for the three input fields (placeholder text is real writing)
- 2–3 voice example lines for each of the four non-Skeptic stakeholders (Skeptic already has 3)
- How the "coming soon" treatment on the other boards reads without feeling half-finished
- Failure modes: malformed AI response, API timeout, empty or nonsensical user input
