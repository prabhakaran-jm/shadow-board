import type { DecisionBrief } from "./schema"

export const pageIntro = {
  h1: "Shadow Board",
  tagline: "Pressure-test a decision before you commit.",
  framing:
    "Get a structured review from five stakeholder perspectives. Shadow Board does not decide for you. It shows you where the decision is weak, what it depends on, and what you need to learn before you move.",
}

export const boardContextLine =
  "Product Strategy Board — A structured review from five stakeholder perspectives."

export const formLabels = {
  decision: "What decision are you making?",
  options: "What options are you weighing?",
  stakes: "What feels most at stake?",
}

export const placeholders = {
  decision:
    "Should we launch our AI meeting assistant as a free Chrome extension before building the paid team dashboard?",
  options:
    "Launch the free extension now and build the paid dashboard later, or wait and launch a more complete paid team product.",
  stakes:
    "Speed to market, clarity of positioning, and whether we risk attracting the wrong users.",
}

export const heroExample = {
  decision: placeholders.decision,
  options: placeholders.options,
  stakes: placeholders.stakes,
}

export const buttonLabels = {
  generate: "Generate Review",
  useExample: "Use example decision",
  copyBriefDefault: "Copy Brief",
  copyBriefCopied: "Copied",
  copyBriefFailed: "Copy failed",
}

export const headlineDefault = "The board is reviewing your decision."
export const headlineSlow = "This review is taking longer than expected."
export const slowLine = "We're still working through the board's response."

export const rotatingLines = [
  "The Product Lead is testing the user value behind this move.",
  "The Engineer is weighing delivery complexity and hidden maintenance cost.",
  "The Designer is looking for where the experience may confuse or lose trust.",
  "The Growth Lead is testing the distribution and positioning logic.",
  "The Skeptic is probing the assumption this decision depends on.",
]

export const errorMessage =
  "The review could not be completed. Your decision is still here. Try again."

export const staleNote = "Review is out of date with your current inputs."

export const voices = {
  product_lead: {
    label: "Product Lead",
    lens: "User value and prioritization",
  },
  engineer: {
    label: "Engineer",
    lens: "Feasibility, complexity, and delivery cost",
  },
  designer_user_advocate: {
    label: "Designer / User Advocate",
    lens: "Clarity, trust, and user friction",
  },
  growth_lead: {
    label: "Growth Lead",
    lens: "Positioning, distribution, and traction",
  },
  skeptic: {
    label: "Skeptic",
    lens: "Assumptions, downside, and hidden risk",
  },
} as const

export const voiceOrder = [
  "product_lead",
  "engineer",
  "designer_user_advocate",
  "growth_lead",
  "skeptic",
] as const

export const briefLabels = {
  section: "Decision Brief",
  core_tension: "Core tension",
  load_bearing_assumption: "Load-bearing assumption",
  what_needs_validation: "What needs validation",
  decision_reframed: "Decision, reframed",
}

export function formatBrief(brief: DecisionBrief): string {
  return [
    "Decision Brief",
    "",
    `Core tension: ${brief.core_tension}`,
    `Load-bearing assumption: ${brief.load_bearing_assumption}`,
    `What needs validation: ${brief.what_needs_validation}`,
    `Decision, reframed: ${brief.decision_reframed}`,
  ].join("\n")
}
