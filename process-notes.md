# Process Notes

## /onboard

**Technical experience:** Intermediate-to-strong web developer. Default stack: Next.js + TypeScript + Tailwind + minimal backend. Strong instincts around UI-first, avoiding whole-app-in-one-shot with AI, and keeping code hand-editable. Heavy ChatGPT and Claude user for planning, scaffolding, and focused edits.

**Learning goals:** Convert existing planning instincts into a deliberate, repeatable SDD workflow. Specific targets: better requirements/acceptance criteria, cleaner context management, reliable structured AI outputs, earlier and more intentional architecture decisions, reusable planning docs. Wants a polished MVP with code they can understand after generation.

**Creative sensibility:** Very strong and specific. North stars: Notion, Linear, Apple Notes. Dark, clean, editorial polish. Strong typography, generous spacing, minimal color on purpose. Explicit anti-pattern: "generic AI dashboard." Target feeling: "a well-designed decision room" — thoughtful, composed, sharp, credible. Use these heavily in /scope and /spec design calls.

**Prior SDD experience:** Has planning instincts (READMEs, flow sketches, feature/non-goal lists) but no end-to-end SDD discipline. Pattern has been light-planning → build-fast → structure-as-you-go. Self-aware about the cost of that pattern — scope creep, accidental architecture, AI output drift. Wants to know "where the line is" for each artifact rather than an intro to concepts.

**Context about who they are:** Arrived with a fully-formed project idea — **Shadow Board**, an AI decision-review tool generating structured stakeholder panels for business/product decisions. Already has sharp constraints (no auth, no DB unless needed, one-session scope, single clean flow). High engagement, articulate, writes in clean bulleted structure. Clearly thinking like a product person, not just a coder.

**Energy/engagement:** High signal, high clarity, low filler. Responds in long, structured, thoughtful answers. Moves at a brisk pace. Already aligned with SDD philosophy — just hasn't operationalized it yet. Calibrate downstream commands to a strong IC looking for process discipline, not fundamentals.

**Notable nuance:** Repeatedly emphasizes "simple but polished" and "credible, not flashy." This is both an aesthetic constraint AND an architectural one — will resist over-engineering but also resist anything that feels half-baked. The tension to hold: keep it small, make it feel *intentional*.

## /scope

**How the idea evolved through conversation:** Learner arrived with Shadow Board already well-formed — target users, core problem, six-step MVP flow, tight constraints, three candidate presets. The conversation took a pre-formed spec and aggressively sharpened it. Three major shifts happened:

1. **Three presets → one.** Learner agreed immediately when I pushed on the "15 distinct voices to prompt-engineer" math. Picked Product Strategy Board with clear reasoning — broadest audience fit, strongest tension potential, cleanest role tropes.
2. **Product identity nailed down.** The most important conversation of the session. Framed the tension: "pressure-testing" thesis vs. a "final recommendation" output. Offered three paths (A: tells-you-what-to-do / B: sit-with-tradeoffs / C: hybrid synthesis). Learner landed on hybrid-leaning-B. Wrote the product thesis himself in the answer: *"Shadow Board does not decide for you. It shows you where the decision is weak, what it depends on, and what you need to learn before you commit."* Banked verbatim — it's the scope doc's north star.
3. **Input form designed.** Pushed learner to specify what had been undefined. He chose a 3-field structured form (decision, options, what's at stake) with strong example copy as the teacher. Explicit "Linear-not-Notion" positioning — gently shapes input without overtaking it.

**Pushback received and how learner responded:**
- *Three presets is too much.* Accepted cleanly. Picked Product Strategy.
- *Final recommendation conflicts with pressure-testing thesis.* Accepted strongly. Went further — wrote his own four-part replacement synthesis (core tension / load-bearing assumption / validation needed / decision reframe).
- *Free-form input will sink demo quality.* Accepted. Chose structured form.
- *Cards = dashboard language; editorial column = document feel.* Accepted immediately. "Not cards. Editorial column."
- *Kill export and regenerate-one-voice.* Accepted both. Coined "prompt casino" as the anti-pattern — banked.
- *Hero demo prompt — consider more emotional charge?* Respectfully rejected. Kept his candidate with reasoning ("disagreement feels strategic, not theatrical"). Good judgment call.
- *Tone operationalized into 3–5 sentence limit + position-statement-first.* Accepted, and added his own tightening — synthesis should be equally disciplined.

**References that resonated:**
- **Stratechery** landed hardest — he didn't comment explicitly but incorporated the editorial-memo tone fully into his final layout/tone decisions.
- **Supreme Court opinions** as mental model for multiple credible voices disagreeing formally — conceptual resonance; structurally frames what the five-voice panel is doing.
- Linear/Notion/Apple Notes were already in his profile but got *operationalized* — "Linear gently shapes input" became the concrete stance for the form.

**Deepening rounds:** Learner chose **1 deepening round**. Pressure-tested four things: hero prompt, cards-vs-column, generation state, tone operationalization. Material improvements to the doc:
- Flipped layout from "vertical stack of cards" (implicit in initial dump) to "editorial column, no borders" — major aesthetic shift
- Added generation-state design (calm rotating status text) that didn't exist in initial spec
- Operationalized "memo tone" into concrete constraints (3–5 sentences, position-statement-first, anti-pattern don't-list) that /spec prompts can directly enforce
- Added Stratechery / Amazon 6-pager / Supreme Court references that weren't in the original profile
- Surfaced and specified the Decision Brief's visual weight treatment

Without this round, the scope doc would have named "the decision room" aesthetic but carried a cards-based mental model underneath — a significant latent contradiction that would have caused friction in /spec. The round was high-value.

**Active shaping:** Learner drove direction assertively throughout. Specific moments:
- Wrote his own four-part closing synthesis structure rather than accepting my framing
- Chose hero prompt with independent reasoning and held the line when I offered a "sharper" alternative
- Unprompted additions: "prompt casino" anti-pattern, "The app should feel deliberate" framing, tightening the synthesis to match voice discipline
- Explicit "Linear-not-Notion" spectrum positioning was his phrasing, not mine
- Every cut was ratified with reasoning, not accepted passively

Learner is operating as a strong product IC who wants process discipline, not ideas. Calibrate downstream commands accordingly: lead with sharp tradeoff questions, trust his gut on product identity, keep pressure-testing rather than suggesting features.

## /prd

**What changed vs. the scope doc:** The scope doc sketched the product's identity, five voices, layout language, and what's cut. The PRD operationalized every behavior. Substantive expansions beyond scope:

- **Top-of-page framing copy** written verbatim — not "a short explainer" but three shipped lines doing three named jobs (what it is, what to expect, thesis). Learner wrote the copy himself.
- **Three-field form fully specified** — field types (all textareas), visible sizes, placeholder copy shipped verbatim for all three fields, per-field character thresholds (25/20/20), disabled-until-valid button state, no semantic validation.
- **Board selector cut entirely.** Major unprompted scope tightening. Learner's reasoning: aspirational UI dilutes product honesty, and "one excellent flow" is the MVP. Replaced with static board context line.
- **Generation state operationalized** — five specific rotating status lines written verbatim (one per voice, in voice order), 1.8–2.2s cadence, minimum 4s floor, 20s slow-response copy shift, soft fade-in on reveal.
- **Voice block structure fully specified** — fixed header format (role + lens descriptor, no invented names), lens copy written verbatim for all five, fixed order with Skeptic last, position-statement-on-its-own-line, thin-rule separators, stable cross-run role identity.
- **Decision Brief operationalized** — each of the four parts now has length discipline (1–2 sentences), sub-label-above-text treatment, visual-weight recipe (background tint + larger type + padding + stronger separator), Copy Brief button placement/label/behavior, exact clipboard output format.
- **Editing & regenerate semantics** — stale-state behavior (output stays visible but dimmed, inline "out of date" note, manual regenerate only), regenerate-with-identical-input permitted, one-output-at-a-time rule, fields locked during generation to prevent race conditions.
- **Failure semantics hardened** — "partial failure = total failure" rule, single silent retry on malformed output, calm inline error copy shipped verbatim, input preserved across failure.
- **Submission story named** — the hero screenshot moment is the generated review page with original decision still visible at top, five voices in column, Decision Brief visually dominant near bottom. Hero demo prompt reaffirmed.

**"What if" moments that surprised him:** Partial failure was the strongest — he hadn't previously named it, and once surfaced he landed hard on "show zero voices rather than four-plus-broken." Stale-state-on-edit was another — his instinct was "clear it," but on reflection he chose "keep it visible, mark it stale" to preserve comparison context. Both are product-protective moves the agent wouldn't have arrived at without the explicit push.

**Pushback / strong positions:**
- *Cut the selector entirely.* Unprompted. Named the tradeoff himself ("visible ambition vs. product honesty") and chose honesty.
- *No Synthesis framing sentence above the Decision Brief.* Pushed back on my suggestion — "extra transition copy weakens the confidence of the structure." Cleaner move.
- *Empty form on load, not pre-filled with hero prompt.* Rejected the instant-demo path; kept "respects the seriousness of the tool." Compromised with a secondary "Use example decision" action — got both demo value and default honesty.
- *No invented personal names on voices.* Decided roles should feel like stable sections, not character roleplay.
- *Partial failure is failure.* Held the line on strictness when the tempting alternative was graceful degradation.

**Scope guard conversations:** Clean. Two genuine cuts happened in-conversation (board selector, Synthesis framing sentence), both learner-driven. "What We'd Add With More Time" captured seven legitimate extensions (additional boards, streaming, per-voice regen, session history, export formats, mobile polish, sharing) without bloating the core. Desktop-first with narrow-screen fallback is the right responsive posture for a 3–4 hour build of a reading-heavy product.

**Deepening rounds:** Learner chose **2 deepening rounds** (mandatory beats + 2 follow-up batches). Material improvements per round:
- *Round 1* surfaced submission hero moment, empty state handling, AI output validation policy, partial-failure stance, and basic accessibility rules. The partial-failure rule is arguably the single most important output of this conversation — it makes the product's quality bar explicit.
- *Round 2* locked exact page copy (lens descriptors, example-decision UX, post-generation scroll target, page chrome policy, Decision Brief transition). All ship-ready strings. Without this round, `/spec` would have had to invent copy or delegate to `/build`, introducing drift risk.

Both rounds were high-value. The PRD now contains enough shipped copy that `/build` should have near-zero prose-generation burden — almost everything textual is either placeholder copy or labels already written.

**Active shaping:** Sustained pattern from /scope. Learner drove outcomes, not suggestions. He wrote his own framing copy verbatim. He cut the selector unprompted. He rejected the Synthesis framing sentence. He defined the character thresholds himself (20–25 / 15–20 / 15–20) rather than waiting for me to propose numbers. He wrote all five voice lens descriptors in a batch. He rejected name-based voice personalities ("no character theater") in favor of stable role identity. He made the mobile-scope tradeoff explicitly and stopped at "functional fallback" without prompting.

Every decision in the PRD was ratified with reasoning, often with unprompted elaboration on why. Calibrate /spec accordingly: he will make strong calls; your job is to surface the tradeoffs he hasn't seen, not to recommend defaults.

## /spec

**Technical decisions made and rationale:**

- **Stack:** Next.js 16.x App Router + TypeScript + Tailwind + OpenAI Node SDK + Zod v4. No DB, no global state, no form library, no animation library. Learner made this call fast and held the line — "boring, readable decisions" was his stated north star throughout.
- **LLM provider:** OpenAI, not Anthropic. Reasoning: simplest path to strict structured output; reliability over model personality; schema adherence is load-bearing for the product.
- **Model:** `gpt-5.4-mini`. Learner accepted reasoning that voice distinction is a prompt design problem, not horsepower. Flagship swap is a one-line change if quality disappoints in `/build`.
- **Deployment:** Vercel + demo video backup. Learner explicitly accepted the API-key-exposure tradeoff during judging in exchange for demo credibility.
- **Data contract:** Fixed-shape object (`product_lead: VoiceReview`, etc.), not an array. Learner pushed back on my initial array-with-enum proposal with sharp reasoning — removes duplicate/missing/sort edge cases entirely. This was the cleanest active-shaping moment of the conversation.
- **One system prompt, one file:** Full voice cards live together in `lib/prompts.ts`. Learner rejected distributing few-shot examples across the schema. Fit his "authorship in one place" preference.
- **State machine:** Single `useReducer` in `app/page.tsx`, reducer logic in `lib/reducer.ts`. Five statuses (`idle | generating | complete | stale | error`). Validity derived, not stored. Learner dropped my proposed `filling` status — "status is about workflow state, not form completeness." Sharper framing than mine.
- **Timing:** 4s minimum floor (`Promise.all([fetch, wait4s])`), 20s slow-threshold (stop rotation + swap to static line), 25s SDK timeout. Learner chose stop-rotation at 20s — "continuing to announce specific voices after 20s reads as performative rather than credible."
- **Typography:** Source Serif 4 (prose) + Inter (UI). Learner refused to defer the font choice to `/build` — "typography is too central to the product feel."
- **Stale-state treatment:** Dedicated dimmer color (`#727278`), not wrapper opacity. Learner rejected opacity explicitly: "it weakens everything uniformly... I would rather control the typography directly than fade the whole artifact."

**What the learner was confident about vs uncertain:**

Confident about: stack, state scope, "boring" as a principle, avoiding wrapper-level abstractions (opacity, global state, form libraries), no verdicts anywhere in the product, error always replacing review on a new run, keeping Copy button state local, keeping Skeptic card untouched ("best card in the set").

Uncertain / delegated to me: exact font choice between Source Serif 4 / Newsreader / Instrument Serif (accepted my default); OpenAI model tier (accepted mini with reasoning); exact CSS variable values for the palette; specific Tailwind focus-ring class names; structure of retry logic in the route.

**Stack choices and why (summary):**
- Next.js 16 App Router — current Next.js pattern, route handlers sufficient for single POST endpoint.
- TypeScript — natural with Zod types flowing through.
- Tailwind — utility-first, no class abstraction.
- OpenAI `gpt-5.4-mini` — reliability + cost; flagship is one line away.
- Zod v4 — SDK's `zodResponseFormat()` handles conversion internally.
- Vercel — zero-config for App Router.

**Deepening rounds:** Learner chose **1 deepening round**, targeted at four specific areas he named upfront: full prompt text, rotating status copy + timing, failure edge cases, accessibility basics. This was unusually directive — he treated the round less as "pressure-test my assumptions" and more as "finish the remaining drafting work I want locked before /build." High-value:

- *Prompt text round* produced the full ship-ready system prompt with his six revisions (sharpened Product Frame opening, 2 added banned phrases, generalized "from a ... perspective," revised Decision Brief opening, anti-restatement rule, anti-repetition rule). Without this, `/build` would have had to draft ~600 lines of prompt text without spec guidance — real drift risk.
- *Timing round* nailed the stop-rotation-at-20s behavior and the scroll target (first voice's role label, not output container top) — both decisions that affect user perception of seriousness.
- *Failure round* locked the client re-parse and "Copy failed" label — both product-protective calls the learner landed on decisively.
- *A11y round* locked focus behavior, aria-live regions, Cmd/Ctrl+Enter, reduced-motion, stale contrast. Learner chose option (b) dimmer color over my proposed (c) opacity — a specific design-intent call I hadn't fully considered.

Without this round the spec would have shipped with "prompt architecture" but not the actual prompt, and several product-quality decisions would have slipped to `/build` as judgment calls. Very high-value round.

**Active shaping:**

Sustained pattern from `/scope` and `/prd`. Learner drove outcomes, not suggestions, throughout:

- Rejected array-of-voices schema in favor of fixed-shape object with sharper reasoning than mine.
- Rejected `filling` status in the reducer — cleaner conceptual framing.
- Rejected wrapper opacity for stale state — specific design-intent reasoning.
- Rejected deferring font choice to `/build` — protecting product quality.
- Rewrote my Product Frame opening to be more operational and less narrative.
- Revised Designer and Growth voice cards with concrete improvements (grounded "trust contract" abstraction; broadened Growth beyond user-vs-buyer mechanic).
- Added four banned phrases I hadn't included ("from a strategic perspective," "it comes down to," "ultimately," "the key is to"; plus "in this context" and "at the end of the day" in the deepening round).
- Added "do not restate the user's input" and "do not repeat phrases from voice sections" guardrails unprompted.
- Unprompted rename: `Orientation` → `PageIntro` for readability.
- Chose error-replaces-review on new run — "one run owns the output area at a time."
- Chose SDK timeout over AbortController for simplicity.

Every technical decision was ratified with reasoning, often with unprompted elaboration. The /spec conversation was less "agent proposes, learner reacts" and more "agent drafts, learner revises with specificity." Calibrate `/checklist` accordingly — the learner will break work into items with strong opinions on granularity; surface tradeoffs he hasn't seen rather than propose defaults.

**Did deeper specification catch architecture issues that would have caused problems in /build?**

Yes, in at least four places:
1. The schema shape decision (object vs array) would have been a real source of bugs if left to build — invalid-role retries, missing-role fallbacks, client-side sort logic, etc.
2. The stop-rotation-at-20s behavior would have likely been implemented as continuous rotation otherwise, and the product would have felt less honest during slow responses.
3. The client re-parse (belt-and-suspenders) would probably have been skipped without explicit spec, creating a class of silent bugs during build-time edits.
4. The stale-state implementation (dimmer color vs opacity) is the kind of thing that would have shipped "wrong" without explicit decision — opacity is the instinct reach; learner's specific color preference is the product-correct call.


## /checklist

**Sequencing decisions and rationale:** Learner chose foundations-first with one early sanity slice rather than either pure foundations-first or thin-slice. His own six-phase framing drove the structure: (1) Foundations — schema, prompts, copy, reducer; (2) Generation route; (3) End-to-end sanity check; (4) Production UI; (5) States + polish; (6) Deploy + submission. Rationale he articulated: "the schema and prompt contract are already the real backbone" but "I do not want to build the whole interface on top of untested plumbing." The sanity slice (item 6) is a deliberate guardrail between plumbing and UI, not a thin-slice strategy. This is a sharper framing than the default either/or — his own.

**Methodology preferences chosen:**
- **Build mode:** Autonomous with three verification checkpoints (after item 6, after item 12, after item 14). Each checkpoint requires a plain-language review summary covering: what's done, what's left, any spec divergence, code areas worth understanding. Learner's explicit discipline: "move straight through inside each phase; only pause at the agreed checkpoints unless something materially breaks."
- **Verification:** Yes — at the three named checkpoints, plus strong per-item verify conditions (discussed below).
- **Git cadence:** Per checklist item, commit message format `phase-N: <title>` (e.g., `phase-1: add zod schemas`). Learner wanted the phase structure to remain readable in git history while still giving fine-grained rollback points.
- **Comprehension checks / check-in cadence:** N/A (autonomous mode).

**How many items and estimated total build time:** 17 items. Estimated 4–6 hours at 15–25 minutes per item. Honestly on the high side for a 3–4 hour target — flagged to learner during gut-check, he accepted the count and chose to split an item rather than merge. His reasoning was spot-on: the risk isn't item count, it's items being too wide. Implicit tradeoff: he'd rather go over time than ship a messy autonomous build.

**What the learner was confident about vs needed guidance on:**
- *Confident throughout:* phase structure, per-phase boundaries, checkpoint placement, commit cadence, submission story, hero screenshot crop (explicitly requested "Skeptic visible" — strong product instinct), video structure (4-beat narrative with "Decision, reframed" as climax), public repo with `docs/` committed as a signal of spec-driven development, discipline reminders for items 1/14/16.
- *Accepted my proposals:* initial 16-item breakdown (gut-checked and ratified), Phase 4 reorder proposal (ReviewOutput before timing orchestration), five hidden-dependency fixes, acceptance sharpness level.
- *Drove specifically:* split of item 9 into (a) GenerationState presentation + (b) timing orchestration; renumbering to 17 items; refusing to merge 7+8 or 14+15 with articulate reasoning ("GitHub/README and deploy/video are different kinds of work; merging them saves very little but makes history less clean"); explicit verify-level examples that set the floor for the whole checklist.

**Submission planning notes:** Core story locked verbatim — thesis as lede ("Shadow Board does not decide for you…"), then Problem → What it does → What makes it different → Why it matters. 4 screenshots confirmed, with explicit direction that the review hero shot must include Skeptic. "Decision, reframed" locked as the primary wow moment — the line judges should remember. Secondary: the full five-voice column. Vercel default domain accepted (no custom domain in scope). Demo video structure locked at 60–90s with 4 beats: thesis (0–15s) → form + generation (15–45s) → voices (45–75s) → Decision Brief climax (75–90s). Video must be recorded after final polish, not before. Public GitHub repo with `docs/` committed — he framed this as a learning-hackathon credibility move: "makes the process visible... shows the app was built through the spec-driven workflow, not just shipped as code." README requirements locked.

**Deepening rounds:** Learner chose **1 deepening round**, directive rather than exploratory — he named the three angles he wanted pressure-tested upfront (hidden dependencies, acceptance sharpness, Phase 4 risk ordering) and used the round to finalize specific changes rather than discover new ones. High value:

- *Hidden dependencies round* surfaced five concrete shifts that prevented retrofitting later: (1) client defensive re-parse moved from item 13 into item 7's handleSubmit — catches malformed responses from the moment the fetch lifecycle is born; (2) `<ReviewOutput />` accepts `stale` prop from birth in item 10; (3) first voice's `headingRef` + `tabIndex={-1}` wired in item 10, so item 14 only adds the `useEffect` that triggers focus; (4) `<GenerationState />` accepts `rotatingLineIndex` + `slowThreshold` props from item 9 with hardcoded safe defaults during items 10–11; (5) reducer's stale transition (SET_INPUT from `complete` → `stale`) made explicit in item 4. Without this, items 13–14 would have needed to retrofit components built in items 9–11 — a real build-time risk in autonomous mode.
- *Acceptance sharpness round* set the verification floor for every item. Learner was explicit: "I do not want fuzzy checks like looks right, works, seems fine. I want checks an autonomous builder cannot bluff." Every verify step in the final doc ends with a concrete, observable action (e.g., "run `curl` with payload X and confirm 200 response contains keys Y", "paste into text editor and confirm output matches exactly `string`"). This is arguably the most important output of /checklist for autonomous mode — it converts the checklist from a guideline into a contract.
- *Phase 4 reorder round* adopted learner's proposed ordering: ReviewOutput before timing orchestration. Rationale he articulated: "I would rather confirm the final review can render correctly before spending time on timer behavior." This means item 12 becomes the final puzzle piece of Phase 4 — by the time timers go in, the review code is known-good, so any bug is in timers. Reduces debugging ambiguity.

Without this round, the checklist would have shipped with (a) retrofit risk in items 13–14, (b) verifications soft enough for an autonomous agent to fudge, and (c) a Phase 4 ordering where review rendering risk compounded with timer complexity. Very high-value round.

**Active shaping:** Sustained pattern from all prior phases. Specific moments:
- Wrote his own six-phase framing unprompted as the answer to the sequencing question. His phase labels became the structural spine of the doc.
- Proposed and justified the item-9 split independently, with reasoning sharper than my prompt ("visual component stays separate from async orchestration"). Called out exactly the five moving parts inside the original item that made it risky.
- Rejected both merge suggestions (7+8, 14+15) with one-line justifications each.
- Specified commit message format with examples, not just a cadence — encoded phase visibility in git history as a first-class concern.
- Named the three discipline reminders (items 1/14/16) himself: "stop the moment the dark page renders cleanly," "polish-and-a11y pass, not a redesign pass," "deploy → verify hero flow → record one clean video. Done." These are now locked in the Execution Notes header.
- Defined the verification level explicitly, with seven example verify conditions, before I drafted them. Set the floor rather than waiting for a proposal.
- Framed the deepening round directively — "one last deepening round focused on these three things, then generate" — rather than open-ended. Treated the round as finishing the remaining drafting work, not as pressure-testing assumptions.

The /checklist conversation was the shortest of the four planning commands — the heavy thinking was already done in /spec, and he moved crisply from answer to answer. Calibrate /build accordingly: at the three checkpoints, give him a concrete summary of what changed and what's next, not a discussion opening. He will drive direction at checkpoints if anything needs to shift.
