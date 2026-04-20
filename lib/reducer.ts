import type { BoardReview } from "./schema"
import { heroExample } from "./copy"

export type Status = "idle" | "generating" | "complete" | "stale" | "error"

export type Inputs = {
  decision: string
  options: string
  stakes: string
}

export type State = {
  status: Status
  inputs: Inputs
  review: BoardReview | null
  slowThreshold: boolean
  rotatingLineIndex: number
}

export const initialState: State = {
  status: "idle",
  inputs: { decision: "", options: "", stakes: "" },
  review: null,
  slowThreshold: false,
  rotatingLineIndex: 0,
}

export type Action =
  | { type: "SET_INPUT"; field: keyof Inputs; value: string }
  | { type: "USE_EXAMPLE" }
  | { type: "SUBMIT" }
  | { type: "ROTATE" }
  | { type: "SLOW_THRESHOLD" }
  | { type: "GENERATION_SUCCESS"; review: BoardReview }
  | { type: "GENERATION_FAILED" }

export function isValid(inputs: Inputs): boolean {
  return (
    inputs.decision.trim().length >= 20 &&
    inputs.options.trim().length >= 15 &&
    inputs.stakes.trim().length >= 15
  )
}

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_INPUT": {
      const inputs = { ...state.inputs, [action.field]: action.value }
      const nextStatus: Status =
        state.status === "complete" ? "stale" : state.status
      return { ...state, inputs, status: nextStatus }
    }
    case "USE_EXAMPLE": {
      const inputs = { ...heroExample }
      const nextStatus: Status =
        state.status === "complete" ? "stale" : state.status
      return { ...state, inputs, status: nextStatus }
    }
    case "SUBMIT":
      return {
        ...state,
        status: "generating",
        slowThreshold: false,
        rotatingLineIndex: 0,
      }
    case "ROTATE":
      return {
        ...state,
        rotatingLineIndex: (state.rotatingLineIndex + 1) % 5,
      }
    case "SLOW_THRESHOLD":
      return { ...state, slowThreshold: true }
    case "GENERATION_SUCCESS":
      return { ...state, status: "complete", review: action.review }
    case "GENERATION_FAILED":
      return { ...state, status: "error", review: null }
    default:
      return state
  }
}
