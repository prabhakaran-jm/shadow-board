import { z } from "zod"

export const GenerateRequest = z.object({
  decision: z.string().min(20),
  options: z.string().min(15),
  stakes: z.string().min(15),
})
export type GenerateRequest = z.infer<typeof GenerateRequest>

const VoiceReview = z.object({
  position_statement: z.string().min(1),
  supporting_body: z.string().min(1),
})
export type VoiceReview = z.infer<typeof VoiceReview>

const DecisionBrief = z.object({
  core_tension: z.string().min(1),
  load_bearing_assumption: z.string().min(1),
  what_needs_validation: z.string().min(1),
  decision_reframed: z.string().min(1),
})
export type DecisionBrief = z.infer<typeof DecisionBrief>

export const BoardReview = z.object({
  product_lead: VoiceReview,
  engineer: VoiceReview,
  designer_user_advocate: VoiceReview,
  growth_lead: VoiceReview,
  skeptic: VoiceReview,
  decision_brief: DecisionBrief,
})
export type BoardReview = z.infer<typeof BoardReview>
