# Shadow Board — Product Requirements

## Problem Statement

Founders, product managers, and small startup teams routinely make ambiguous, high-stakes decisions under time pressure — launches, pivots, pricing calls, build-vs-partner tradeoffs — and the AI tools available to them today tend to validate direction rather than challenge it. The cost of a weakly-tested decision compounds: wasted runway, lost focus, and commitments that turn out to rest on assumptions nobody stress-tested. Shadow Board exists to give that person a structured pressure-test from five stakeholder perspectives before they commit, and to leave the final judgment with them.

**Product thesis:** *Shadow Board does not decide for you. It shows you where the decision is weak, what it depends on, and what you need to learn before you commit.*

---

## User Stories

Stories are grouped into seven epics that track the user's path through the product. Downstream commands (`/spec`, `/checklist`, `/build`) reference these epic headings, so they are stable.

### Orienting to the Product

- As a first-time visitor, I want to understand what Shadow Board is and what kind of output I'll get before I start typing, so that I arrive at the form with the right expectations.
  - [ ] The page opens with an H1 reading **Shadow Board**.
  - [ ] A one-line tagline appears beneath the H1: **Pressure-test a decision before you commit.**
  - [ ] A 2–3 line body block appears beneath the tagline, communicating the five-perspective review and the "does not decide for you" thesis. Copy to ship:
        *Get a structured review from five stakeholder perspectives. Shadow Board does not decide for you. It shows you where the decision is weak, what it depends on, and what you need to learn before you move.*
  - [ ] No feature bullets, hero section, marketing language, or "AI-powered" framing appears above the form.
  - [ ] A board context line appears above the form (or directly above the generated review — placement to be confirmed in `/spec`):
        **Product Strategy Board — A structured review from five stakeholder perspectives.**
  - [ ] No board selector, tabs, pills, or "coming soon" items appear anywhere on the page.

- As a visitor, I want the overall page to feel like a considered document, not a dashboard or landing page, so that the product's seriousness is legible before I've read a word of output.
  - [ ] Dark theme by default; high-contrast typography; generous vertical spacing.
  - [ ] No nav bar, no app shell, no marketing-style footer in the main reading flow.
  - [ ] At most a single muted utility element (e.g., a small GitHub link or a one-line "Built for the Devpost Learning Hackathon" in muted text) is permitted in a corner or at the page foot. These are peripheral, not structural.

### Framing the Decision

- As a user with a specific decision to pressure-test, I want a structured three-field form that shapes my thinking, so that the panel reacts to a real, well-framed decision rather than a vague dump.
  - [ ] Three required fields appear in fixed order, each with a plain-language label and no helper text block by default:
        1. **What decision are you making?** — multi-line textarea, ~3–4 visible lines, the largest field in the form.
        2. **What options are you weighing?** — multi-line textarea, ~2–3 visible lines.
        3. **What feels most at stake?** — multi-line textarea, ~2–3 visible lines.
  - [ ] Placeholder copy (ships verbatim):
        - Decision field: *Should we launch our AI meeting assistant as a free Chrome extension before building the paid team dashboard?*
        - Options field: *Launch the free extension now and build the paid dashboard later, or wait and launch a more complete paid team product.*
        - Stakes field: *Speed to market, clarity of positioning, and whether we risk attracting the wrong users.*
  - [ ] On fresh page load, all three fields are empty — only placeholders are visible. No auto-prefill of the hero demo prompt.
  - [ ] A secondary action labeled **Use example decision** appears near the form. Clicking it fills all three fields with the hero demo prompt values above. This action is for instant demo value; it is not the default state.

- As a user filling in the form, I want the Generate button to clearly indicate when my input is usable, so that I understand the tool is shaping me toward good input without policing me.
  - [ ] The primary action is labeled **Generate Review**.
  - [ ] The button is disabled until all three fields contain non-trivial input. Minimum character thresholds:
        - Decision field: ~20–25 characters.
        - Options field: ~15–20 characters.
        - Stakes field: ~15–20 characters.
  - [ ] The disabled state reads as intentional, not broken — no error styling, no inline "please fill this in" messaging by default.
  - [ ] Once all three fields pass the threshold, the button becomes active.
  - [ ] The form applies no semantic/quality validation beyond character thresholds. Garbage text that passes the threshold (e.g., repeated characters) is allowed through — the app stays out of the "serious enough?" judgment business.

- As a keyboard-oriented user, I want sensible keyboard support so that I can operate the form without reaching for the mouse.
  - [ ] Tab order moves cleanly through the three form fields and into the Generate button.
  - [ ] **Cmd+Enter** (macOS) / **Ctrl+Enter** (Windows/Linux) submits the form when the Generate button is active. If implementation cost is trivial, ship it; if not, defer without guilt.
  - [ ] Focus states are visible on all interactive elements.

### Reviewing the Decision

- As a user who has just submitted a decision, I want the wait to feel like deliberation rather than loading, so that the tool's seriousness carries through the in-between moment.
  - [ ] The instant Generate is clicked, the form remains visible; all three fields become read-only; the Generate button becomes disabled.
  - [ ] A generation state block appears directly below the form, in the position where the review will render.
  - [ ] The block contains one headline line and one rotating status line:
        - Headline (fixed): **The board is reviewing your decision.**
        - Rotating lines (5 total, one per voice, in voice order):
          1. *The Product Lead is testing the user value behind this move.*
          2. *The Engineer is weighing delivery complexity and hidden maintenance cost.*
          3. *The Designer is looking for where the experience may confuse or lose trust.*
          4. *The Growth Lead is testing the distribution and positioning logic.*
          5. *The Skeptic is probing the assumption this decision depends on.*
  - [ ] Rotation cadence: each line is visible for 1.8–2.2 seconds; transitions use a fade, not an abrupt swap.
  - [ ] Motion is restricted to a subtle pulse or fade on the rotating line. No spinner, skeleton screens, progress bars, or "AI is thinking" affordances.

- As a user whose API call returns unusually fast or unusually slow, I want the state to behave with discipline rather than breaking the tone, so that the deliberation feel is preserved across variance.
  - [ ] **Minimum duration floor:** the generation state is held on screen for ~4 seconds minimum, even if the response returns sooner. The user must see at least 2 rotating status lines before output transitions in.
  - [ ] **Slow-response threshold:** if generation has not completed after ~20 seconds, the headline copy shifts to acknowledge the delay:
        *This review is taking longer than expected. We're still working through the board's response.*
  - [ ] When the final output arrives, it replaces the generation state block with a soft fade-in / reveal. No jarring snap.
  - [ ] After output renders, the viewport auto-scrolls to the top of the generated review — landing around the first voice section with the output heading clearly visible. It does not scroll past the first voice or jump to the Decision Brief.

### Reading the Board

- As a user reading the generated review, I want five stakeholder perspectives in a clear, editorial column, so that I can scan the full panel in one continuous read and feel the distinct angles without the page feeling branded or gimmicky.
  - [ ] Five voice sections render in one continuous column (no card borders, no bounding boxes).
  - [ ] Voices always appear in this fixed order: **Product Lead → Engineer → Designer / User Advocate → Growth Lead → Skeptic.**
  - [ ] Each voice section has four structural elements, in order:
        1. Role label (small, restrained, likely small-caps or all-caps depending on what typography supports).
        2. Short lens descriptor (muted text, one line).
        3. Lead position statement (its own line, visually distinct — larger than body text, heavier weight).
        4. Supporting reasoning (one compact paragraph, 3–5 sentences total including the lead).
  - [ ] Role headers + lens descriptors ship with this exact copy:
        - **Product Lead** / *User value and prioritization*
        - **Engineer** / *Feasibility, complexity, and delivery cost*
        - **Designer / User Advocate** / *Clarity, trust, and user friction*
        - **Growth Lead** / *Positioning, distribution, and traction*
        - **Skeptic** / *Assumptions, downside, and hidden risk*
  - [ ] No invented personal names are used. Role identity alone carries the header.
  - [ ] No per-voice color coding, no role icons, no colored dots. Typography and spacing do the differentiation.
  - [ ] Between voices: generous vertical whitespace plus a thin horizontal rule. No bordered cards.

- As a user reading the reviews, I want each voice to feel quotable and disciplined, so that the content reads like editorial analysis rather than AI filler.
  - [ ] Each voice's position statement reads like a standalone, quotable lead line — the sharpest sentence in the section.
  - [ ] Supporting reasoning is one compact paragraph — no bullets inside the voice block, no sentence-per-line styling.
  - [ ] Total length per voice is capped at 3–5 sentences (lead statement + supporting body).
  - [ ] Prose tone is Stratechery / Amazon 6-pager register: calm, editorial, no "it's important to note," no "overall," no paragraph-length filler.

- As a user scanning the page context, I want the form to stay visible above the output, so that I can see the exact decision the board is reviewing while I read.
  - [ ] The form remains visible above the generated output after generation completes.
  - [ ] The form is not auto-collapsed, auto-summarized, or scrolled out of view.
  - [ ] The fields become editable again once generation finishes.

### Landing on the Synthesis

- As a user who has read the five voices, I want a distilled synthesis that names the real tradeoff and the load-bearing assumption without telling me what to do, so that I leave with sharper thinking rather than a verdict.
  - [ ] A **Decision Brief** block renders after the final voice (Skeptic).
  - [ ] A stronger separator sits above the block, distinguishing it from the voice sections. No intermediate "Synthesis" label, no framing sentence ("*The board synthesizes…*"). The brief stands on its own authority.
  - [ ] The block carries heavier visual weight than any single voice, achieved through combination:
        - Distinct **Decision Brief** section label at the top of the block.
        - Subtle tinted background shift or surface treatment against the dark canvas.
        - Slightly larger body type than voice sections.
        - More generous internal padding.
        - Clear internal spacing between the four parts.
  - [ ] The block contains four parts in fixed order, each with its own sub-label above the text:
        1. **Core tension** — 1 sentence preferred, 2 max.
        2. **Load-bearing assumption** — 1 sentence preferred. Names the belief the decision rests on.
        3. **What needs validation** — 1–2 sentences. Names the key unknown and what evidence would reduce it.
        4. **Decision, reframed** — 1 sentence preferred. Shifts how the user sees the decision. **Not a verdict. Not a recommendation to act or not act.**
  - [ ] No verdict language anywhere in the brief ("*ship it,*" "*don't ship it,*" "*choose option B*" are all out).

- As a user who wants to take the synthesis with me, I want a frictionless way to copy a clean text version, so that I can paste it into notes, Slack, or a doc without cleanup.
  - [ ] A **Copy Brief** button sits at the top-right of the Decision Brief block. It is part of the block header, not floating.
  - [ ] The button is keyboard-accessible.
  - [ ] Clicking it copies a clean, plain-text version of the Decision Brief to the clipboard in this exact structure:
        ```
        Decision Brief

        Core tension: …
        Load-bearing assumption: …
        What needs validation: …
        Decision, reframed: …
        ```
  - [ ] The user's original form inputs are **not** included in the copied text. The brief stands alone.
  - [ ] On click, the button label swaps briefly to **Copied**; optional subtle checkmark is acceptable. No loud toast. Feedback is quiet and immediate. The label returns to **Copy Brief** after ~2 seconds.

### Refining the Decision

- As a user who wants to iterate, I want to edit my inputs after reading the review and regenerate, so that I can see how the board responds to a refined framing.
  - [ ] After generation completes, form fields become editable again.
  - [ ] The moment the user edits any field, the currently-displayed output is marked as **stale**:
        - A small inline note appears above the review: *Review is out of date with your current inputs.*
        - The existing output remains visible but is rendered with subtly reduced contrast (stale styling).
        - The output is not cleared automatically.
  - [ ] The Generate Review button becomes active again once the edited form is valid. Button label stays **Generate Review** (no "Regenerate" variant).
  - [ ] When the user clicks Generate Review with edited inputs, the stale output clears, the generation state appears in its place, and the new output replaces it when ready.

- As a user who wants a second angle on the same input, I want to regenerate without changing anything, so that I can see what a fresh run of the same decision surfaces.
  - [ ] Regenerating with identical input is permitted — the Generate Review button becomes active again after any completed run.
  - [ ] When clicked, the existing output clears; the generation state appears in its place; the new output replaces it when ready.
  - [ ] Only one output is displayed at a time. Prior outputs are not retained.

- As a user mid-generation, I should not be able to create a race condition by editing during the run.
  - [ ] While generation is in progress, all three fields are read-only and the Generate button is disabled. Editing during generation is not possible.

### Handling Failure

- As a user whose request fails, I want the error state to feel like part of the product, not a system breakdown, so that I retain trust and can retry without friction.
  - [ ] If generation fails for any reason (API error, timeout, malformed response after one retry, partial/missing voices), the product shows a calm inline failure state in place of the generation block:
        *The review could not be completed. Your decision is still here. Try again.*
  - [ ] The user's input is preserved. Fields become editable again. No retyping required.
  - [ ] A single **Try again** action is available — either as a button in the failure block or by re-enabling the Generate Review button. (Exact surface to be decided in `/spec`.)
  - [ ] The error tone is brief and non-dramatic. No "something went wrong," no stack traces, no blamey system language.

- As a user, I want malformed AI output treated as a failure, not as a degraded review, so that I never see a compromised board.
  - [ ] The API response is validated for structural completeness:
        - All five voices exist.
        - Each voice has a lead position statement and supporting body.
        - The Decision Brief contains all four required parts (core tension, load-bearing assumption, what needs validation, decision reframed).
  - [ ] If validation fails, the app retries the generation **once** transparently. If the retry also fails validation, the failure state (above) is shown.
  - [ ] **Partial failure = total failure.** The app never renders four valid voices and a broken fifth. The board's completeness is load-bearing for the product's value.
  - [ ] The app does not attempt UI-layer rewriting, repair, or patching of malformed output.

---

## What We're Building

Everything above, shipped for desktop-first viewing with graceful narrow-screen fallback.

- **Top-of-page orientation.** H1, tagline, framing copy, board context line.
- **Three-field structured input form.** Empty by default, with "Use example decision" as a secondary action. Character-threshold validation.
- **Generate Review action.** Disabled until form is valid; locks fields during generation.
- **Generation state.** Calm headline + rotating voice-specific status lines. Minimum 4s floor. 20s slow-response shift.
- **Five voice review column.** Fixed order, fixed role headers with lens descriptors, position-statement-first structure, 3–5 sentences per voice, editorial typography.
- **Decision Brief.** Four-part distilled synthesis with visual dominance on the page. Copy Brief action.
- **Editing and regenerate.** Stale-state treatment on edit. Regenerate-with-identical-input permitted. One output at a time.
- **Error handling.** Inline calm failure state, input preserved, retry without retyping, single silent retry on malformed output, partial-failure = total-failure.
- **Keyboard basics.** Tab order, visible focus, Cmd/Ctrl+Enter to submit (if cheap), focus moves to review heading after generation.
- **Responsive fallback.** Desktop-first; narrow screens stack into a single column without breaking. No separate mobile interaction model.

### Acceptance criteria for "Done"

- [ ] A new visitor can read the framing copy, fill the three fields, click Generate Review, watch the deliberation state, read five distinct voices, land on the Decision Brief, and copy a clean text version — end-to-end in under a minute.
- [ ] All five voices feel visibly distinct in substance (user value, feasibility, usability, positioning, risk) despite using identical visual treatment.
- [ ] The Decision Brief reads as a distillation, contains no verdict, and is clearly the most visually authoritative block on the page.
- [ ] The hero demo prompt — *"Should we launch our AI meeting assistant as a free Chrome extension before building the paid team dashboard?"* — produces a review where all five voices have earned, non-overlapping angles and the Decision Brief names the real strategic tradeoff cleanly.
- [ ] Editing any field after generation marks the review as stale without destroying it; regenerating with identical input is allowed; one run is shown at a time.
- [ ] A failed generation shows the calm inline error, preserves input, and can be retried without data loss.

---

## What We'd Add With More Time

Lighter treatment — a sentence each. Available as starting points for `/iterate` if the build completes early.

- **Two additional boards** — Startup Launch Board and Hiring Board, each with five distinct stakeholder voices prompt-engineered to the same discipline.
- **Streaming generation** — voices stream in one at a time in the rotating-status order, for a stronger "deliberation" demo moment than the minimum-duration floor.
- **Regenerate a single voice** — when one voice lands weak, refresh just that voice without rerunning the whole panel.
- **Session history** — keep the last few reviews in local storage so a user can flip between recent runs without losing them.
- **Export formats** — PDF or markdown download of the Decision Brief (or full review) in addition to clipboard copy.
- **Full mobile polish** — a deeply considered narrow-screen reading experience rather than a graceful fallback.
- **Decision Brief sharing** — a shareable URL or snippet that renders the brief without requiring the viewer to run Shadow Board themselves.

---

## Non-Goals

Explicit carve-outs — surfaces the product will not touch in MVP, and why.

- **No final verdict.** No "ship it," "don't ship it," "choose option B." A verdict would undercut the product's entire thesis. The Decision Brief names tension, assumption, and validation needs, then stops.
- **No accounts, auth, or database.** Single-session by design. Reload = fresh start. Any persistence decision revisits this explicitly.
- **No semantic input validation.** If the user types garbage that passes the character threshold, the AI handles it. The app does not police decision "seriousness."
- **No partial rendering of a broken panel.** If validation fails after one silent retry, the user sees the calm failure state — never four valid voices and a broken fifth.
- **No per-voice regenerate.** One generate button. Whole panel or nothing. Protects the product from "prompt casino" feel.
- **No board selector in the UI.** Only Product Strategy is real; no "coming soon" items in the main flow. UI honesty over aspirational breadth.
- **No streaming.** Calm rotating status text carries the deliberation feel at a fraction of the build cost.
- **No card-border aesthetic.** Editorial column with typography and whitespace doing the separation. Cards are dashboard language.
- **No comparison view / history.** Only one review rendered at a time. Regeneration replaces; it does not stack.
- **No dedicated mobile UX.** Desktop-first, narrow-screen functional fallback only.

---

## Open Questions

Items the conversation didn't fully resolve. Flagged with when they need to be answered.

- **Board context line placement** — above the form vs. above the generated review. Either works; `/spec` should pick one and commit. **Resolve before `/spec` completes.**
- **Exact typography pairing** — serif-for-prose / sans-for-UI vs. all-sans with weight variation. The editorial feel is committed at the PRD level, but the typographic pairing choice is `/spec` territory. **Resolve in `/spec`.**
- **Try again surface on failure** — a dedicated button inside the failure block, or simply re-enabling Generate Review. **Resolve in `/spec`; can be decided during build if needed.**
- **Cmd/Ctrl+Enter submit shortcut** — shipped if cheap, deferred if not. **Decide during `/build`.**
- **Thin-rule vs. pure-whitespace separators between voices** — the PRD specifies a thin horizontal rule plus generous whitespace, but if the rule reads as too dashboard-y in implementation, pure whitespace is an acceptable fallback. **Decide during `/build` by eye.**
- **Peripheral utility chrome** — whether to ship a GitHub link and/or a "Built for the Devpost Learning Hackathon" muted line, and where exactly. **Decide during `/build` or `/iterate`; low-stakes.**
- **Stale-state contrast level** — the exact visual treatment that reads as "out of date" without reading as "broken." **Decide during `/build` by eye.**
