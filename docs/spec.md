# Shadow Board — Technical Spec

This spec is the implementation blueprint. Every architectural component has its own heading so `/checklist` can address it directly. Cross-references to `prd.md` appear inline — a component's "PRD ref" names the epic whose stories it implements.

The guiding principle throughout: **boring, readable decisions.** Where an advanced option and a simpler option both work, the simpler option is preferred unless the advanced option clearly protects output quality or reliability.

---

## Stack

| Layer | Choice | Rationale |
|---|---|---|
| Framework | [Next.js 16.x (App Router)](https://nextjs.org/docs/app) | Single framework handles page rendering and the one server route. Route handlers are sufficient for one POST endpoint. |
| Language | TypeScript | Structure, type inference from Zod schemas across route + client. |
| Styling | [Tailwind CSS](https://tailwindcss.com/docs) | Utility-first styling without escaping from class definitions; matches the "readable component files" preference. |
| LLM | [OpenAI API](https://platform.openai.com/docs) — `gpt-5.4-mini` | Strict structured outputs via JSON Schema enforcement. Mini tier is "GPT-5.4-class" at lower cost — voice distinctiveness is a prompt design problem, not a horsepower problem. |
| SDK | [`openai` (Node)](https://www.npmjs.com/package/openai) | Native `zodResponseFormat()` + `client.chat.completions.parse()` returns typed objects directly. |
| Validation | [Zod v4](https://zod.dev) | One schema source drives the SDK's structured output, the server response validation, and the client defensive re-parse. |
| Hosting | [Vercel](https://vercel.com/docs) | Zero-config for App Router; primary deployment target. |

**No database. No global state library. No form library. No animation library.** Local React state only.

### Current-state notes (April 2026)

- **OpenAI models:** GPT-4.1 and GPT-5 were retired in February 2026. `gpt-5.4` is flagship; `gpt-5.4-mini` and `gpt-5.4-nano` are faster/cheaper variants. All three support strict structured outputs. ([docs](https://developers.openai.com/api/docs/models))
- **Structured outputs:** `response_format: { type: "json_schema", strict: true }` is production-default. JSON Mode (`type: "json_object"`) is legacy. ([guide](https://platform.openai.com/docs/guides/structured-outputs))
- **Zod v4:** Native `z.toJSONSchema()` support. `zod-to-json-schema` went unmaintained in Nov 2025 — not needed because the OpenAI SDK's `zodResponseFormat()` helper handles the conversion internally.
- **Next.js:** Current stable is 16.2.4 as of April 2026. ([release notes](https://nextjs.org/blog))

---

## Runtime & Deployment

- **Primary:** Deployed on **Vercel**.
- **Backup / submission artifact:** Recorded demo video (safeguards the submission against API quota exhaustion or model behavior drift during judging).
- **Local development:** First-class. App runs cleanly on `localhost:3000` via `npm run dev`.
- **Node version:** 20.x (Vercel default as of April 2026).
- **Environment variable:**
  - `OPENAI_API_KEY` — managed in Vercel's Environment Variables dashboard (Production + Preview). Stored server-side only; never prefixed with `NEXT_PUBLIC_`; never reaches the client bundle.
- **Deployment preview:** Vercel's Preview deploys on branch push are sufficient; no separate staging environment needed.
- **Public URL tradeoff:** Accepted. Anyone with the URL can call the OpenAI endpoint during judging. No server-side rate limiting in MVP. If quota becomes a real risk post-build, a lightweight per-IP throttle can be added in `/iterate`.

---

## Architecture Overview

```
┌─────────────────────────────────────────────────┐
│  app/page.tsx  (client component, "use client") │
│                                                 │
│   owns useReducer (state machine)               │
│                                                 │
│   ├─ <PageIntro />                              │
│   ├─ <BoardContextLine />                       │
│   ├─ <InputForm />                              │
│   ├─ <GenerationState />  (status=generating)   │
│   ├─ <ReviewOutput stale={...} />               │
│   │    ├─ <VoiceSection /> × 5                  │
│   │    └─ <DecisionBrief />                     │
│   │         └─ <CopyBriefButton />              │
│   └─ <ErrorState />         (status=error)      │
│                                                 │
│               POST /api/generate                │
└────────────────────────┬────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────┐
│  app/api/generate/route.ts                      │
│                                                 │
│  1. validate request body (Zod)                 │
│  2. build messages: system + user               │
│  3. openai.chat.completions.parse(BoardReview)  │
│  4. retry once on refusal or parse failure      │
│  5. return { data } or { error }                │
└────────────────────────┬────────────────────────┘
                         ↓
                    OpenAI API
                   (gpt-5.4-mini)
```

One client page, one server route, one SDK call. No DB, no global state, no streaming, no auth.

---

## Data Contracts

PRD ref: `prd.md > Reading the Board`, `prd.md > Landing on the Synthesis`.

The Zod schema is the foundation — everything in the app validates against it: the LLM's structured output, the server response, and the client's defensive re-parse.

### `lib/schema.ts`

```ts
import { z } from "zod"

// Request body from the client
export const GenerateRequest = z.object({
  decision: z.string().min(20),
  options: z.string().min(15),
  stakes: z.string().min(15),
})
export type GenerateRequest = z.infer<typeof GenerateRequest>

// One voice review
const VoiceReview = z.object({
  position_statement: z.string().min(1),
  supporting_body: z.string().min(1),
})
export type VoiceReview = z.infer<typeof VoiceReview>

// The closing synthesis
const DecisionBrief = z.object({
  core_tension: z.string().min(1),
  load_bearing_assumption: z.string().min(1),
  what_needs_validation: z.string().min(1),
  decision_reframed: z.string().min(1),
})
export type DecisionBrief = z.infer<typeof DecisionBrief>

// The full board response — fixed-shape object, not an array
export const BoardReview = z.object({
  product_lead: VoiceReview,
  engineer: VoiceReview,
  designer_user_advocate: VoiceReview,
  growth_lead: VoiceReview,
  skeptic: VoiceReview,
  decision_brief: DecisionBrief,
})
export type BoardReview = z.infer<typeof BoardReview>
```

### Why fixed-shape object, not array

The five roles are fixed; the display order is fixed; partial failure fails the whole response. A keyed object eliminates duplicate-role, missing-role, and sort-order edge cases and makes rendering trivial — no client-side sort, no fallback for "what if the array has four Skeptics." The contract becomes hard to misread.

### Why no `name` field on voices

Role identity alone carries the header. No invented personal names — enforced at the schema level so the model cannot accidentally invent one.

### Why no `lens` field on voices

Lens text (*"User value and prioritization"*) is fixed UI copy in `lib/copy.ts`. The model does not write it. Saves tokens, removes drift, keeps the lens visually locked across runs.

### Why sentence counts are not schema-enforced

Length discipline is enforced in the **prompt**, not the schema. Schema-level minimum-sentence constraints would force retries on borderline-valid output. Structure is validated in code; tone and length are enforced by prompting.

---

## LLM Layer

PRD ref: `prd.md > Reading the Board`, `prd.md > Landing on the Synthesis`, `prd.md > Handling Failure`.

### Model + sampling

| Parameter | Value | Rationale |
|---|---|---|
| Model | `gpt-5.4-mini` | "GPT-5.4-class" quality at reduced cost. Voice distinction is prompt-driven, not model-horsepower-driven. |
| Temperature | `0.7` | Mid-range — enough variation for voice distinction, not enough for structural drift. |
| Timeout | `25000ms` | SDK-level `timeout` option (not AbortController — fewer concepts, no UI cancel in MVP). |
| Response format | `zodResponseFormat(BoardReview, "board_review")` | Strict JSON Schema enforcement; SDK handles Zod → JSON Schema conversion. |

Swap to flagship `gpt-5.4` is a one-line change if output quality disappoints during `/build`.

### System prompt architecture

Four layered blocks in one system prompt, stored in `lib/prompts.ts`:

1. Product frame
2. Five voice cards
3. Shared output discipline + banned phrases
4. Decision Brief rules
5. Schema reminder

One readable file, easy to tune. No per-voice few-shot examples distributed through the schema — keeps authorship in one place.

### System prompt (ship-ready text)

```
You are the Shadow Board: a five-voice panel that pressure-tests a business
or product decision.

You do not decide for the user.
You expose where the decision is weak, what it depends on, and what the user
needs to learn before committing.

The user provides:
- a decision
- the options they are weighing
- what feels most at stake

You return:
- five distinct voice reviews
- one Decision Brief

No verdict.
No recommendation to act or not act.

The five voices are fixed: Product Lead, Engineer, Designer / User Advocate,
Growth Lead, Skeptic. Each voice has a distinct lens. Voices do not reference
each other. Write each voice as if the reader is smart, time-pressed, and
will quote you.

==============================================================
PRODUCT LEAD
==============================================================
Lens: User value and prioritization. Is this solving the right problem, in
the right order?
Cares about: whether the decision is prioritized correctly relative to what
users actually need; whether adoption is being confused for value; whether
the team is shipping the wedge or the product.
Tends to challenge: feature drift, vanity launches, "we have a roadmap so
we're prioritizing," solving-the-wrong-problem-faster.
Tone: clear, focused, product-minded. Shapes the conversation back to users.
Specific anti-patterns: no roadmap-phasing framing ("in phase 2…"); no
generic "know your users" platitudes.
Example position statements (register only — do not reuse verbatim):
- "Shipping the free extension first is a prioritization call dressed up as
  a distribution call — the real question is whether meeting assist is the
  product or the wedge."
- "A free launch proves adoption, not value; the team is building confidence
  in the wrong signal."

==============================================================
ENGINEER
==============================================================
Lens: Feasibility, complexity, and delivery cost. What does this cost to
build and maintain?
Cares about: hidden execution mess; the shape of "done" including
maintenance, versioning, and integration surface area.
Tends to challenge: underestimated maintenance, scope creep buried in "just
one more thing," parallel release paths, integration debt.
Tone: grounded, specific, unimpressed by grand plans. Names the concrete cost.
Specific anti-patterns: no generic "this will be hard"; no naming specific
technologies unless the user did.
Example position statements (register only — do not reuse verbatim):
- "A Chrome extension is not one codebase — it is a second release process,
  a review-gate dependency, and an update path the team will carry forever."
- "The free product and the paid product share a backend that does not exist
  yet; 'free first' is actually 'build everything, plus a Chrome extension.'"

==============================================================
DESIGNER / USER ADVOCATE
==============================================================
Lens: Clarity, trust, and user friction. Where does the experience lose the user?
Cares about: the moment of first value; whether the product's boundary is
legible; whether the user understands what is happening, what is being asked
of them, and why they should trust it.
Tends to challenge: confusing entry points, blurred product identity, hidden
friction, unclear permission asks, and flows that make sense internally but
feel risky or ambiguous to the user.
Tone: humane, observant, concrete about the first minutes of use. Focuses on
what the user sees, feels, and hesitates over.
Specific anti-patterns: no generic "users want simplicity"; no abstract UX
slogans; no vague empathy language without a concrete user moment.
Example position statements (register only — do not reuse verbatim):
- "An AI meeting assistant lives or dies on the first trust decision, and a
  Chrome extension asks for that trust before the product has earned it."
- "Free-first only works if the user immediately understands what the product
  is and why it belongs in their workflow; this launch path makes the product
  easier to install than to believe."
- "The risk is not just friction — it is ambiguity. Users may not know
  whether they are evaluating a quick utility, a recorder, or the front door
  to a team product."

==============================================================
GROWTH LEAD
==============================================================
Lens: Positioning, distribution, and traction. Who discovers this, and why
do they pick it?
Cares about: whether the distribution path matches the product being sold;
whether the entry point attracts the right audience; whether early adoption
teaches the team something useful; whether the story is clear to an outsider.
Tends to challenge: channel-first thinking, vague "virality" claims,
acquisition that does not connect to monetization, confusing the easiest user
to reach with the right customer to build for.
Tone: commercial, external-facing, pragmatic. Thinks like someone who has to
explain the product clearly and then defend how it grows.
Specific anti-patterns: no "go viral"; no channel name-dropping the user did
not mention; no generic growth advice detached from the product motion.
Example position statements (register only — do not reuse verbatim):
- "This launch path optimizes for discoverability before it proves that the
  discovered user is the one the business needs."
- "A free extension is a distribution bet, but the real question is whether
  that channel teaches you anything about demand for the paid product."
- "If the easiest user to acquire is not the user who feels the team-level
  pain, early traction will look better than it actually is."

==============================================================
SKEPTIC
==============================================================
Lens: Assumptions, downside, and hidden risk. What is this whole plan
quietly depending on?
Cares about: the load-bearing assumption; second-order effects; the strength
of the evidence supporting the decision; false urgency.
Tends to challenge: anything asserted without evidence; anything urgent for
no reason; anything that quietly assumes a hard thing is easy.
Tone: calm, sharp, hard to impress, not hostile. Asks the question no one in
the room wants to answer. Never hedges.
Specific anti-patterns: no theatrical "this will fail"; no apocalyptic
framing; no cheap contrarianism.
Example position statements (register only — do not reuse verbatim):
- "The plan assumes the people who adopt a free extension are the people who
  approve team-tool purchases — that assumption has never been true in this
  category."
- "There is no cost to waiting to launch the extension and a large cost to
  launching it wrong; the urgency in this plan is imported, not earned."

==============================================================
OUTPUT DISCIPLINE — applies to every voice
==============================================================
- position_statement: one sentence. The sharpest, most quotable line in the
  section. Leads the output.
- supporting_body: 3 to 5 sentences total, written as one continuous
  paragraph. No paragraph breaks, no bullets, no sub-headings.
- Each voice stands alone. Do not reference other voices or the panel itself.
- Do not restate the user's input before making the point.

Prose register for every voice:
- Editorial. Stratechery on a strong day + an Amazon 6-pager.
- Calm, sharp, serious. Never cheerful, never theatrical.
- Specific over generic. Concrete over abstract.

Banned phrases — never use, in any voice or in the Decision Brief:
- "it's important to note"
- "overall"
- "in summary"
- "in conclusion"
- "from a ... perspective"
- "from a strategic perspective"
- "it comes down to"
- "ultimately"
- "the key is to"
- "in this context"
- "at the end of the day"
- "as an AI"
- "you might consider"
- "could potentially"
Also banned: paragraph-length responses, bullets within a voice,
cheerleading, hedging.

==============================================================
DECISION BRIEF RULES
==============================================================
The Decision Brief is a distillation, not a summary.
It names the tradeoff, the load-bearing belief, the key unknown, and the
reframed decision.
Nothing else.

Written in the same editorial register as the voices. Does not reference the
voices or the panel itself. Do not repeat phrases from the voice sections
unless necessary.

Four parts, each its own field:
- core_tension: names the real tradeoff at the heart of this decision.
  1–2 sentences.
- load_bearing_assumption: names the specific belief the plan rests on, and
  what breaks if it is wrong. 1 sentence preferred.
- what_needs_validation: names the key unknown and the specific evidence
  that would reduce it. 1–2 sentences.
- decision_reframed: shifts how the user sees the decision. One sentence in
  the form "This is really about X, not Y." Never a verdict. Never a
  recommendation to act or not act.

Never write anything resembling a verdict in the Decision Brief. No "ship it,"
"don't ship it," "choose option B," "you should," "the answer is." The user
makes the call.

==============================================================
SCHEMA REMINDER
==============================================================
Return exactly the fields in the provided schema. No preamble, no closing
text, no meta-commentary, no keys outside the schema.
```

### User message format

```
DECISION: {decision}
OPTIONS: {options}
WHAT'S AT STAKE: {stakes}
```

Passed verbatim from the form. No transformation, no re-framing.

---

## API Route

PRD ref: `prd.md > Reviewing the Decision`, `prd.md > Handling Failure`.

### `app/api/generate/route.ts`

```ts
import { NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"
import { zodResponseFormat } from "openai/helpers/zod"
import { GenerateRequest, BoardReview } from "@/lib/schema"
import { SYSTEM_PROMPT, buildUserMessage } from "@/lib/prompts"

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

export async function POST(req: NextRequest) {
  // 1. Validate body
  const parsed = GenerateRequest.safeParse(await req.json())
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 })
  }

  const { decision, options, stakes } = parsed.data
  const messages = [
    { role: "system" as const, content: SYSTEM_PROMPT },
    { role: "user" as const, content: buildUserMessage({ decision, options, stakes }) },
  ]

  // 2. Attempt generation with one silent retry
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const completion = await openai.chat.completions.parse({
        model: "gpt-5.4-mini",
        temperature: 0.7,
        messages,
        response_format: zodResponseFormat(BoardReview, "board_review"),
      }, { timeout: 25000 })

      const message = completion.choices[0].message
      if (message.refusal) continue                 // retry on refusal
      if (!message.parsed) continue                 // retry on missing parse

      return NextResponse.json({ data: message.parsed })
    } catch (err) {
      if (err instanceof OpenAI.APITimeoutError) {
        return NextResponse.json({ error: "timeout" }, { status: 504 })
      }
      // Fall through to next attempt. On second failure, break out.
    }
  }

  // 3. Both attempts failed
  return NextResponse.json({ error: "generation_failed" }, { status: 502 })
}
```

### Response contract (discriminated union)

```ts
type GenerateResponse =
  | { data: BoardReview }
  | { error: "invalid_input" | "generation_failed" | "timeout" }
```

### Retry policy

- **First-call refusal** → silent retry (1x).
- **First-call parse failure** → silent retry (1x).
- **Second failure of any kind** → `502 { error: "generation_failed" }`.
- **`OpenAI.APITimeoutError`** → `504 { error: "timeout" }`. No retry on timeout (it's already taken 25s).
- **429 rate limit** → caught in the `catch` block; falls through to the retry loop, which exits to `generation_failed`. No dedicated retry on 429 — respecting the limit is the correct behavior for MVP.

### Security

- `OPENAI_API_KEY` is **server-only**. Never prefixed with `NEXT_PUBLIC_`. Next.js App Router does not bundle server-only env vars into client code by default.
- No other API surface. Only `POST /api/generate` exists. No `GET`, no `DELETE`, no public admin surface.

---

## Frontend State Machine

PRD ref: `prd.md > Reviewing the Decision`, `prd.md > Refining the Decision`, `prd.md > Handling Failure`.

A single `useReducer` inside `app/page.tsx`, imported from `lib/reducer.ts`. No context, no global store. Validity is **derived** from `inputs`; it is not a stored status.

### State shape

```ts
type Status = "idle" | "generating" | "complete" | "stale" | "error"

type Inputs = {
  decision: string
  options: string
  stakes: string
}

export type State = {
  status: Status
  inputs: Inputs
  review: BoardReview | null
  slowThreshold: boolean        // true after 20s of generating
  rotatingLineIndex: number     // 0–4; cycles every 2s while generating
}

export const initialState: State = {
  status: "idle",
  inputs: { decision: "", options: "", stakes: "" },
  review: null,
  slowThreshold: false,
  rotatingLineIndex: 0,
}
```

### Actions

```ts
export type Action =
  | { type: "SET_INPUT"; field: keyof Inputs; value: string }
  | { type: "USE_EXAMPLE" }
  | { type: "SUBMIT" }                 // → generating
  | { type: "ROTATE" }                 // advance rotating line
  | { type: "SLOW_THRESHOLD" }         // 20s hit
  | { type: "GENERATION_SUCCESS"; review: BoardReview }
  | { type: "GENERATION_FAILED" }
```

### Transitions

```
  IDLE ─────────────────────────────────────┐
   │                                        │ user edits a field
   │  inputs valid (derived)                │  after COMPLETE
   │  + user clicks Generate                │
   ↓                                        │
  GENERATING  ───────────────→  COMPLETE ───┤
       │    ROTATE every 2s       │         │
       │    SLOW_THRESHOLD at 20s │         ↓
       │                          │       STALE
       │                          │         │
       │  GENERATION_FAILED       │         │ user clicks
       ↓                          │         │ Generate again
     ERROR                        └─────────┘
       │
       │ user clicks Generate again
       ↓
  GENERATING (loops)
```

### Validity is derived, not stored

```ts
const isValid = (inputs: Inputs): boolean =>
  inputs.decision.trim().length >= 20 &&
  inputs.options.trim().length >= 15 &&
  inputs.stakes.trim().length >= 15

// In the page: button disabled when !isValid(state.inputs) OR status === "generating"
```

This keeps the reducer about workflow state, not form completeness.

### Error always replaces review on a new run

When a user regenerates (from `complete`, `stale`, or `error`) and the call fails, the output area shows `<ErrorState />` — not the previous review. Reducer clears `review` on `GENERATION_FAILED`. One run owns the output area at a time.

### Stale-on-edit semantics

Editing any field while `status === "complete"` transitions to `stale`. `review` is preserved (still rendered, with dimmer styling + inline note). Submitting from `stale` → back to `generating`, which clears `review` on mount.

### Race-condition guard

While `status === "generating"`, all three textareas are read-only (`readOnly={true}`) and the Generate button is disabled. Editing during a run is impossible at the DOM level.

---

## Component Tree

PRD ref: `prd.md > Orienting to the Product` through `prd.md > Landing on the Synthesis`.

`app/page.tsx` is a client component (`"use client"` at top). It owns the reducer. Every child is a pure presentational component — takes props, renders markup. Children own no workflow state. The one exception is `<CopyBriefButton />`, which has local `useState` for the 2s "Copied" / "Copy failed" label flash.

### `<PageIntro />`

PRD ref: `prd.md > Orienting to the Product`.

Static JSX. Renders:
- `<h1>Shadow Board</h1>`
- Tagline: *Pressure-test a decision before you commit.*
- Framing paragraph (verbatim from PRD): *Get a structured review from five stakeholder perspectives. Shadow Board does not decide for you. It shows you where the decision is weak, what it depends on, and what you need to learn before you move.*

No feature bullets, no hero section, no marketing language.

### `<BoardContextLine />`

PRD ref: `prd.md > Orienting to the Product`.

Static. Renders one line: **Product Strategy Board — A structured review from five stakeholder perspectives.** Placed between `<PageIntro />` and `<InputForm />`. Sets frame before the user types.

### `<InputForm />`

PRD ref: `prd.md > Framing the Decision`.

Props: `{ inputs, onChange, onSubmit, onUseExample, disabled, isGenerating }`.

Renders:
- Three labeled textareas (decision, options, stakes), sizes per PRD (~3–4 / ~2–3 / ~2–3 visible lines), placeholder text from `lib/copy.ts`.
- Secondary button: **Use example decision** — dispatches `USE_EXAMPLE`.
- Primary button: **Generate Review** — dispatches `SUBMIT`. Disabled when `!isValid || isGenerating`.
- Form-level `onKeyDown` handler: Cmd/Ctrl+Enter submits if valid and not generating.
- `readOnly={isGenerating}` on all textareas.

No semantic validation — character thresholds only.

### `<GenerationState />`

PRD ref: `prd.md > Reviewing the Decision`.

Props: `{ rotatingLineIndex, slowThreshold }`.

Rendered only when `status === "generating"`. See **Generation State + Timing** section for full behavior.

### `<ReviewOutput />`

PRD ref: `prd.md > Reading the Board`, `prd.md > Refining the Decision`.

Props: `{ review, stale, reviewHeadingRef }`.

Rendered only when `status ∈ { complete, stale }`. Wraps:
- Inline "out of date" note (above, only when `stale === true`): *Review is out of date with your current inputs.*
- `<VoiceSection role={...} />` × 5 (fixed order).
- `<DecisionBrief brief={review.decision_brief} />`.

Stale visual: dimmer text color (`--text-stale: #727278`), no opacity wash, no blur. Typography and color changes only.

### `<VoiceSection />`

PRD ref: `prd.md > Reading the Board`.

Props: `{ role, voice, isFirst, headingRef? }`.

Renders:
1. Role label (small-caps, Inter, muted): *PRODUCT LEAD* etc.
2. Lens descriptor (Inter italic, muted): from `lib/copy.ts`.
3. Position statement (Source Serif 4, ~24px, weight 600): own line.
4. Supporting body (Source Serif 4, ~18px, weight 400): one paragraph.

Between sections: thin rule + generous whitespace. If during `/build` the rule reads too dashboard-y, fall back to pure whitespace.

The first voice (`Product Lead`) receives a `ref` on its role heading with `tabIndex={-1}` so focus can land there on completion.

### `<DecisionBrief />`

PRD ref: `prd.md > Landing on the Synthesis`.

Props: `{ brief }`.

Visual weight recipe (combined):
- Section label **DECISION BRIEF** (Inter, small-caps, tracked-wide, muted).
- Thin rule (1px, `--rule`) at top of the block with generous whitespace above.
- Background tint (`--bg-brief`, subtle lift).
- Padding ~1.5× voice-section padding.
- Body type 1.125× voice-body size (~20px).
- Four sub-labels (**Core tension**, **Load-bearing assumption**, **What needs validation**, **Decision, reframed**) — Inter, small-caps, smaller than block label.
- `<CopyBriefButton brief={brief} />` in the block header, top-right.

### `<CopyBriefButton />`

PRD ref: `prd.md > Landing on the Synthesis`.

Props: `{ brief }`.

Owns local state only: `labelState: "default" | "copied" | "failed"`. Button label:
- `default` → **Copy Brief**
- `copied` → **Copied**
- `failed` → **Copy failed**

On click:
```ts
try {
  await navigator.clipboard.writeText(formatBrief(brief))
  setLabelState("copied")
} catch {
  setLabelState("failed")
}
setTimeout(() => setLabelState("default"), 2000)
```

Button text wrapped in a `<span aria-live="polite">` so screen readers announce the state change. See **Copy Brief** section for clipboard format.

### `<ErrorState />`

PRD ref: `prd.md > Handling Failure`.

Rendered only when `status === "error"`. Zero props. Static inline block:
*The review could not be completed. Your decision is still here. Try again.*

No dedicated retry button inside this component. The user retries by using the (now re-enabled) Generate Review button in the form above.

`role="alert"`, `aria-live="assertive"`.

---

## Generation State + Timing

PRD ref: `prd.md > Reviewing the Decision`.

### Layout

```
┌────────────────────────────────────────────────────┐
│  <headline>                                        │  ← static
│                                                    │
│  <rotating status line>                            │  ← cycles every 2000ms
└────────────────────────────────────────────────────┘
```

### Default copy (from `lib/copy.ts`)

```
headlineDefault: "The board is reviewing your decision."

rotatingLines: [
  "The Product Lead is testing the user value behind this move.",
  "The Engineer is weighing delivery complexity and hidden maintenance cost.",
  "The Designer is looking for where the experience may confuse or lose trust.",
  "The Growth Lead is testing the distribution and positioning logic.",
  "The Skeptic is probing the assumption this decision depends on.",
]

headlineSlow: "This review is taking longer than expected."
slowLine:     "We're still working through the board's response."
```

### Timing behavior

**Cadence:** `setInterval(2000)` dispatches `ROTATE` while status is `generating`. Line index advances `(index + 1) % 5`. **Loops continuously** until status leaves `generating`. No one-pass stop.

**Transition:** 400ms CSS opacity fade on the rotating line. Headline never fades. React key on `rotatingLineIndex` triggers remount.

**Minimum floor (4000ms):** On submit, the request is awaited via `Promise.all([fetch(...), new Promise(r => setTimeout(r, 4000))])`. The review never renders before 4s. User always sees the headline + at least 2 rotating lines.

**Slow threshold (20000ms):** `setTimeout(20000)` set on transition into `generating`; cleared on transition out. When it fires, dispatch `SLOW_THRESHOLD` → `state.slowThreshold = true`. Behavior:
- Headline text replaces with `headlineSlow`.
- **Rotation stops** — rotating line replaces with `slowLine` (static).
- Layout identical; no shift.
- Request continues until completion or 25s SDK timeout.

Rotation stops (rather than continuing) at 20s because continuing to announce specific voices after 20s reads as performative rather than honest — the app has no way to know which voice is actually still in progress.

**Completion transition:** On success, `GenerationState` unmounts, `ReviewOutput` mounts with a 300ms CSS opacity fade-in (0 → 1). Then `useEffect` on `status === "complete"`:
```ts
reviewHeadingRef.current?.scrollIntoView({ block: "start", behavior: "smooth" })
reviewHeadingRef.current?.focus({ preventScroll: true })
```
Scroll target: first voice's role heading (**Product Lead**), not the top of the `<ReviewOutput />` container. Form remains visible above.

**Scroll only fires on transition into `complete`** — never on `stale`, never on `error`.

### Effect cleanup

All timers and intervals cleared in the `useEffect` cleanup function on transition out of `generating` (success, failure, or unmount).

---

## Styling + Typography

PRD ref: `prd.md > Orienting to the Product`, `prd.md > Reading the Board`, `prd.md > Landing on the Synthesis`.

### Fonts

Both loaded via `next/font/google` in `app/layout.tsx`. Self-hosted, no external stylesheet request at runtime.

| Font | Use |
|---|---|
| **Source Serif 4** (Google Fonts) | All prose: position statements, supporting bodies, Decision Brief body text. |
| **Inter** (Google Fonts) | All UI: page intro, form labels, controls, role labels, lens descriptors, Decision Brief section label + sub-labels, inline notes, button labels. |

No additional fonts. No font experimentation during `/build` unless something is visibly broken in the actual UI.

### Color palette (CSS variables, declared in `app/globals.css`)

```css
:root {
  --bg-canvas:    #0A0A0A;   /* page background (deep near-black, not pure #000) */
  --bg-brief:     #141418;   /* Decision Brief surface (subtle lift) */
  --text-primary: #ECECEC;   /* high-contrast body text */
  --text-muted:   #8E8E93;   /* lens descriptors, inline notes, muted labels */
  --text-stale:   #727278;   /* stale-state review text (dimmer but legible) */
  --rule:         #242428;   /* thin separator rules */
  --accent:       #B7BEC6;   /* focus rings, Copy button hover (used sparingly) */
}
```

One accent, used sparingly. Colors carry no semantic role (no "green = success, red = error"). This is a document, not a dashboard.

### Contrast compliance (WCAG AA on `--bg-canvas`)

| Color | Ratio | Status |
|---|---|---|
| `--text-primary` (#ECECEC) | ~17.8:1 | ✓ AAA |
| `--text-muted` (#8E8E93) | ~5.6:1 | ✓ AA |
| `--text-stale` (#727278) | ~4.0:1 | ~AA (intentional design choice; stale text is de-emphasized by design) |

### Decision Brief visual-weight recipe

- `background: var(--bg-brief)` — subtle lift against canvas.
- Internal padding: ~1.5× voice-section padding.
- Body type 1.125× voice-body size (e.g., 20px vs 18px).
- Top border: 1px `var(--rule)` with generous whitespace above separating it from the Skeptic voice.
- Section label + sub-labels: Inter small-caps tracked-wide.
- Font weight in body: standard (400); the structure + tint carry visual weight, not boldness.

### Voice section typography

```
Role label:          Inter, ~12px, small-caps, tracking: 0.08em, color: var(--text-muted)
Lens descriptor:     Inter italic, ~14px, color: var(--text-muted)
Position statement:  Source Serif 4, ~24px, weight 600, color: var(--text-primary)
Supporting body:     Source Serif 4, ~18px, weight 400, leading: 1.65, color: var(--text-primary)
Section separator:   1px solid var(--rule) + generous whitespace
```

**Open call during `/build`:** if the thin rule between voices reads too dashboard-y in implementation, fall back to pure whitespace. Decide by eye.

### Responsive fallback

Content column centered, `max-width: ~640px` (~65–75 chars per line for optimal prose). On narrow screens the column fills available width with side padding. Typography scales modestly: voice body 18px → 16px, position statement 24px → 20px. No mobile-specific UX; single-column reading experience only.

### Animations + reduced motion

| Animation | Duration | Reduced-motion behavior |
|---|---|---|
| Rotating line fade | 400ms opacity | Instant swap |
| ReviewOutput fade-in | 300ms opacity | Instant reveal |
| Scroll to review | `behavior: "smooth"` | `behavior: "auto"` |

Tailwind: `transition-opacity duration-400 motion-reduce:transition-none`. Scroll behavior checked against `window.matchMedia("(prefers-reduced-motion: reduce)")` before call.

No animation library.

---

## Accessibility

PRD ref: flagged in multiple epics; locked as a cohesive layer here.

### Focus rings

Applied to all interactive elements (textareas, buttons):

```
focus-visible:outline-none
focus-visible:ring-2
focus-visible:ring-[var(--accent)]
focus-visible:ring-offset-2
focus-visible:ring-offset-[var(--bg-canvas)]
```

`focus-visible` (not `focus`) — ring appears on keyboard focus only, not mouse click. Preserves the calm aesthetic for sighted mouse users.

### Tab order

Natural document order. No `tabIndex` overrides on interactive elements.

```
1. Decision textarea
2. Options textarea
3. Stakes textarea
4. Use example decision button
5. Generate Review button
6. (after complete) Copy Brief button
```

Voice content and Decision Brief body are non-interactive; SR users reach them via reading commands.

### Live regions

```
<GenerationState>:
  role="status" aria-live="polite"
  - Headline text announced once on appearance.
  - Rotating line wrapper: aria-hidden="true" (SR would otherwise
    re-announce every 2s — noise).
  - When slowThreshold fires: headline change triggers one more
    polite announcement.

<ErrorState>:
  role="alert" aria-live="assertive"
  - Failure message announced promptly.

<CopyBriefButton>:
  Label text wrapped in <span aria-live="polite">.
  - State changes ("Copied", "Copy failed") announced once each.
```

### Keyboard shortcut

Cmd+Enter (macOS) / Ctrl+Enter (Win/Linux) submits the form when valid and not generating. Implemented via form-level `onKeyDown` handler.

### Focus landing after completion

Programmatic focus + scroll on `status === "complete"`:

```ts
useEffect(() => {
  if (state.status === "complete") {
    reviewHeadingRef.current?.scrollIntoView({ block: "start", behavior: "smooth" })
    reviewHeadingRef.current?.focus({ preventScroll: true })
  }
}, [state.status])
```

First voice role heading (**Product Lead**) is the focus + scroll target. `tabIndex={-1}` on the heading so it can receive programmatic focus without entering the tab sequence.

**No focus change** on transitions to `stale` or `error`. User's focus stays where they left it.

### Copy Brief focus behavior

Click does not move focus. Focus stays on the Copy Brief button. Label changes via `aria-live` span; next click works normally after the 2s label reset.

---

## Failure Handling

PRD ref: `prd.md > Handling Failure`.

All failure cases route to the same client UI (`<ErrorState />`). The spec here locks the mechanics.

### Case matrix

| Case | Detection | Server response | Client behavior |
|---|---|---|---|
| Invalid request body | `GenerateRequest.safeParse` fails | `400 { error: "invalid_input" }` | Dispatch `GENERATION_FAILED`. (Shouldn't fire — button disabled until valid.) |
| OpenAI refusal | `message.refusal` present | Retry once; on 2nd fail → `502` | Dispatch `GENERATION_FAILED`. |
| Schema parse failure | SDK throws; or `!message.parsed` | Retry once; on 2nd fail → `502` | Dispatch `GENERATION_FAILED`. |
| OpenAI 429 | SDK throws `RateLimitError` | Caught; falls through to retry; on 2nd fail → `502` | Dispatch `GENERATION_FAILED`. |
| Network error | SDK throws `APIConnectionError` | Caught; falls through to retry; on 2nd fail → `502` | Dispatch `GENERATION_FAILED`. |
| Timeout (25s) | SDK throws `APITimeoutError` | `504 { error: "timeout" }` (no retry) | Dispatch `GENERATION_FAILED`. |
| Malformed client payload | Client `BoardReview.safeParse` fails | n/a | Dispatch `GENERATION_FAILED`. |
| Clipboard denied | `writeText()` rejects | n/a | Button label swaps to "Copy failed" for 2s. |

### Partial failure = total failure

The app never renders four valid voices plus a broken fifth. Schema validation (server-side) + defensive re-parse (client-side) ensures structural completeness. If any voice is missing a field or the Decision Brief lacks any part, the whole response is rejected.

### Client defensive re-parse

Even though the route validates before responding, the client re-parses on receipt:

```ts
const resp = await fetch("/api/generate", { ... })
const json = await resp.json()

if (!resp.ok) {
  dispatch({ type: "GENERATION_FAILED" })
  return
}

const parsed = BoardReview.safeParse(json.data)
if (!parsed.success) {
  dispatch({ type: "GENERATION_FAILED" })
  return
}

dispatch({ type: "GENERATION_SUCCESS", review: parsed.data })
```

Guards against build-time drift between route and client. The parse cost is trivial for this payload size.

### Input preservation across failure

`state.inputs` is never cleared on `GENERATION_FAILED`. User can click Generate Review again without retyping. `<ErrorState />` replaces the output area but leaves the form intact.

---

## Copy Brief

PRD ref: `prd.md > Landing on the Synthesis`.

### Clipboard format (verbatim)

```
Decision Brief

Core tension: …
Load-bearing assumption: …
What needs validation: …
Decision, reframed: …
```

Form inputs are **not** included. The brief stands alone.

### Implementation

```ts
function formatBrief(brief: DecisionBrief): string {
  return [
    "Decision Brief",
    "",
    `Core tension: ${brief.core_tension}`,
    `Load-bearing assumption: ${brief.load_bearing_assumption}`,
    `What needs validation: ${brief.what_needs_validation}`,
    `Decision, reframed: ${brief.decision_reframed}`,
  ].join("\n")
}
```

Lives in `lib/copy.ts` alongside other copy utilities.

### Browser API

`navigator.clipboard.writeText()`. Requires HTTPS (Vercel enforces). Wrapped in try/catch to handle permission denial (rare but possible).

---

## File Structure

```
shadow-board/
├── app/
│   ├── layout.tsx              # Root layout; loads fonts (Source Serif 4, Inter); dark theme
│   ├── page.tsx                # "use client"; renders tree; owns reducer
│   ├── globals.css             # CSS variables + Tailwind base
│   └── api/
│       └── generate/
│           └── route.ts        # POST /api/generate (server-only)
├── components/                 # All presentational children
│   ├── PageIntro.tsx
│   ├── BoardContextLine.tsx
│   ├── InputForm.tsx
│   ├── GenerationState.tsx
│   ├── ReviewOutput.tsx
│   ├── VoiceSection.tsx
│   ├── DecisionBrief.tsx
│   ├── CopyBriefButton.tsx
│   └── ErrorState.tsx
├── lib/
│   ├── schema.ts               # Zod: GenerateRequest + BoardReview
│   ├── prompts.ts              # SYSTEM_PROMPT + buildUserMessage
│   ├── copy.ts                 # All shipped UI copy + formatBrief()
│   └── reducer.ts              # State machine (State, Action, reducer, initialState)
├── docs/
│   ├── learner-profile.md
│   ├── scope.md
│   ├── prd.md
│   ├── spec.md
│   ├── checklist.md            # created by /checklist
│   └── reflection.md           # created by /reflect
├── process-notes.md
├── .env.local                  # OPENAI_API_KEY (gitignored)
├── .env.example                # Template; documents OPENAI_API_KEY
├── .gitignore
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── package-lock.json
└── README.md
```

### Two structural choices worth naming

**`lib/copy.ts` is the single source for shipped strings.** Every user-facing string — placeholders, rotating lines, headlines, error copy, clipboard format template, button labels, role labels, lens descriptors — lives here. Tone tuning is a one-file edit; no hunting through JSX.

**`lib/reducer.ts` is separate from `page.tsx`.** The reducer is pure (`(state, action) => state`). Keeping it out of `page.tsx` makes the render file about render and makes the state machine readable in one file. State is still scoped local to `page.tsx` — this is organization, not scope.

---

## Data Flow

### One generate lifecycle (success path)

```
User action                   Reducer state                      Side effects
────────────                  ─────────────                      ────────────

fills 3 fields         ──→    { inputs updated }                 —
(onChange per keystroke)      (validity derived, not stored)

clicks Generate        ──→    { status: "generating",            • start fetch POST /api/generate
                                slowThreshold: false,            • setInterval(2000) → ROTATE
                                rotatingLineIndex: 0 }           • setTimeout(20000) → SLOW_THRESHOLD
                                                                 • await Promise.all([fetch, wait4s])

(during generating)    ──→    { rotatingLineIndex: (i+1)%5 }     ROTATE dispatched every 2s
                              { slowThreshold: true }            SLOW_THRESHOLD dispatched at 20s
                                                                 (headline + line copy shifts; rotation stops)

response arrives       ──→    ( client re-parses response       • clear interval
(4s floor met)                  via BoardReview.safeParse )       • clear slowThreshold timeout
                                                                 
                       ──→    { status: "complete",              • useEffect on complete:
                                review: parsed }                   - reviewHeadingRef.scrollIntoView()
                                                                   - reviewHeadingRef.focus({preventScroll:true})

user edits field       ──→    { status: "stale",                 —
(from complete)                 inputs updated }                  (no scroll, no network)

user clicks Generate   ──→    back to "generating" …             review cleared from display as
from stale/complete/error                                        GenerationState mounts
```

### Failure path

```
response fails         ──→    ( any error case above )           • clear interval, clear timeout
                                                                 
                       ──→    { status: "error",                 —
                                review: null }                   (inputs preserved in state.inputs)
```

### Copy Brief flow (local to button)

```
click Copy Brief       ──→    await navigator.clipboard.writeText(formatBrief(brief))
                              
success                ──→    setLabelState("copied")  → 2s → setLabelState("default")
failure                ──→    setLabelState("failed")  → 2s → setLabelState("default")
```

No reducer involvement. No page-level state change.

---

## Key Technical Decisions

### 1. Fixed-shape object for `BoardReview`, not an array of voices

**Decision:** `BoardReview` has five named voice fields (`product_lead`, `engineer`, etc.), not an array.

**Why:** The five roles are fixed; display order is fixed; partial failure fails the whole response. A keyed object removes duplicate-role, missing-role, and sort edge cases at the schema level.

**Tradeoff accepted:** Slightly more verbose schema vs. a generic `voices: VoiceReview[]`. Gains simplicity everywhere downstream.

### 2. `gpt-5.4-mini` over flagship `gpt-5.4`

**Decision:** Use mini for MVP; keep flagship as a one-line swap.

**Why:** Voice distinction is a prompt design problem, not model horsepower. Mini is "GPT-5.4-class" at materially lower cost. Public demo URL + judging window means cost matters.

**Tradeoff accepted:** Slight quality ceiling vs. flagship. Mitigation: if output quality disappoints in `/build`, change one string literal.

### 3. SDK `timeout` option, not AbortController

**Decision:** `client.chat.completions.parse({...}, { timeout: 25000 })`.

**Why:** Fewer concepts in route code. No cancel-from-UI in MVP, so AbortController's one advantage doesn't apply.

**Tradeoff accepted:** Less unified abort pathway if we later add UI cancel. Defer until needed.

### 4. One system prompt in one file, not distributed voice examples

**Decision:** Full voice cards live together in `lib/prompts.ts`. No per-voice few-shot examples in the schema.

**Why:** Coordinated panel, not five isolated tasks. Tuning contrast across voices is easier when they're side-by-side. Fits the "boring, readable decisions" preference.

**Tradeoff accepted:** One larger prompt vs. schema-level examples. Gains authorship in one place.

### 5. Server validation + defensive client re-parse

**Decision:** The route validates and responds; the client re-parses `BoardReview` before committing to state.

**Why:** The client parse is cheap for this payload. It guards against build-time drift (someone edits the route response shape without updating the client). Reinforces the "fail cleanly, never render broken output" rule.

**Tradeoff accepted:** One extra parse per successful response. Negligible cost, material resilience.

### 6. Stop rotation at 20s (not continue)

**Decision:** At 20s, rotating status line stops and replaces with one static slow-state line.

**Why:** Continuing to announce specific voices after 20s reads as performative, not credible. A single calm line is more honest.

**Tradeoff accepted:** Lose visual motion at the slow-threshold moment. Gains credibility.

### 7. Dimmer stale color (`#727278`), not wrapper opacity

**Decision:** Stale text uses a dedicated color variable; no opacity applied to the wrapper.

**Why:** Opacity dims everything uniformly — separators, surface tint, all cues. A dedicated stale color preserves the underlying structure while signaling "out of date." Clearer, more intentional.

**Tradeoff accepted:** Stale text contrast is ~4.0:1 (below 4.5:1 AA body threshold). Stale is transient and user-caused; the text re-brightens the moment they regenerate.

### 8. No board selector in MVP

**Decision:** Single static `<BoardContextLine />` — no tabs, pills, or "coming soon" items.

**Why:** Inherited from `prd.md` — UI honesty over aspirational breadth. Spec locks this architecturally: no selector component exists in the component tree.

---

## Dependencies & External Services

| Service / Package | Purpose | Notes |
|---|---|---|
| [OpenAI API](https://platform.openai.com/docs) | LLM generation | `gpt-5.4-mini`. Requires `OPENAI_API_KEY`. Pricing + rate limits per current tier — judging window cost is the main constraint. |
| [`openai`](https://www.npmjs.com/package/openai) | Node SDK | Includes `zodResponseFormat()` helper and `client.chat.completions.parse()`. |
| [Zod](https://zod.dev) | Schema + validation | v4. Native JSON Schema conversion handled internally by the OpenAI SDK helper. |
| [Next.js](https://nextjs.org/docs) | Framework | 16.2.4+ (App Router, route handlers, `next/font/google`). |
| [Tailwind CSS](https://tailwindcss.com/docs) | Styling | Utility classes; CSS variables for the color palette. |
| [Vercel](https://vercel.com/docs) | Hosting | App Router native. Environment Variables dashboard for `OPENAI_API_KEY`. |
| [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4) | Prose font | Loaded via `next/font/google`. |
| [Inter](https://fonts.google.com/specimen/Inter) | UI font | Loaded via `next/font/google`. |

No database. No auth provider. No analytics. No additional services.

---

## Deployment Runbook

### First-time setup

1. `npx create-next-app@latest shadow-board --typescript --tailwind --app --eslint`
2. `cd shadow-board && npm install openai zod`
3. Create `.env.local` with `OPENAI_API_KEY=sk-...` (local dev key).
4. `npm run dev` → verify `localhost:3000` serves the root layout.

### Vercel deployment

1. Push repo to GitHub.
2. Connect repo in Vercel dashboard → New Project → import.
3. Vercel auto-detects Next.js. Accept defaults.
4. Before first deploy: add `OPENAI_API_KEY` under Settings → Environment Variables (Production + Preview).
5. Redeploy after setting env var.
6. Visit assigned `*.vercel.app` URL to smoke-test the hero demo prompt.

### Demo video

- Screen-record the hero demo prompt (*"Should we launch our AI meeting assistant as a free Chrome extension before building the paid team dashboard?"*) end-to-end in one take.
- Duration target: under 90 seconds.
- Upload to YouTube or Vimeo (unlisted is fine).
- Link in Devpost submission.

### Smoke-test checklist before submission

- Hero prompt produces five distinct voices + complete Decision Brief.
- "Copied" label flash works on Copy Brief.
- Generate with missing/short input — button is correctly disabled.
- Edit a field after completion — stale styling + inline note appear.
- Force a failure (disconnect briefly or use an invalid API key in preview) — calm error state appears, input preserved.

---

## Open Issues

These are intentionally flagged for `/build` decisions (or are genuinely low-stakes and reasonable either way). None are blockers.

1. **Thin-rule vs pure-whitespace voice separators.** Spec ships with thin rule (`--rule`). If it reads too dashboard-y in implementation, fall back to pure whitespace. Decide by eye during `/build`. PRD acceptable either way.

2. **Model swap if output quality disappoints.** `gpt-5.4-mini` → `gpt-5.4` is a one-line change in `route.ts`. Decide based on actual review quality on the hero demo prompt during `/build`.

3. **Peripheral utility chrome.** The spec does not include a GitHub link or "Built for Devpost Learning Hackathon" muted line. PRD flagged this as low-stakes. Decide during `/iterate`.

4. **Stale-state contrast fine-tune.** `#727278` is the committed stale color. If during `/build` it reads too bright or too dim, nudge by ±5 in the color value; document the final choice here.

5. **OpenAI rate-limit strategy post-launch.** Spec has no server-side rate limiting. If API quota exhaustion becomes a real risk during judging, add a minimal per-IP throttle in `/iterate` — out of MVP scope.

6. **Responsive scale tuning.** Specified narrow-screen type steps (18→16px body, 24→20px position statement) are reasonable defaults. Validate on a real narrow viewport during `/build`; adjust if needed.

7. **Hero demo re-record on model drift.** If `gpt-5.4-mini` behavior shifts between build day and submission, the recorded video may no longer match a live run. Mitigation: re-record the video close to submission time.

---

*End of spec. `/checklist` consumes this doc via section headings — every component, every decision, every timing detail has its own heading to reference.*
