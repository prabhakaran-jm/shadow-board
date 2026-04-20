"use client"

import { useReducer, useRef } from "react"
import { reducer, initialState, isValid } from "@/lib/reducer"
import { BoardReview } from "@/lib/schema"
import { PageIntro } from "@/components/PageIntro"
import { BoardContextLine } from "@/components/BoardContextLine"
import { InputForm } from "@/components/InputForm"
import { GenerationState } from "@/components/GenerationState"

export default function Page() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const firstHeadingRef = useRef<HTMLElement | null>(null)

  async function handleSubmit() {
    if (!isValid(state.inputs) || state.status === "generating") return
    dispatch({ type: "SUBMIT" })

    try {
      const resp = await fetch("/api/generate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(state.inputs),
      })

      if (!resp.ok) {
        dispatch({ type: "GENERATION_FAILED" })
        return
      }

      const json = await resp.json()
      const parsed = BoardReview.safeParse(json.data)
      if (!parsed.success) {
        dispatch({ type: "GENERATION_FAILED" })
        return
      }

      dispatch({ type: "GENERATION_SUCCESS", review: parsed.data })
    } catch {
      dispatch({ type: "GENERATION_FAILED" })
    }
  }

  return (
    <main className="mx-auto max-w-[640px] px-6 py-16 space-y-10">
      <PageIntro />
      <BoardContextLine />

      <InputForm
        inputs={state.inputs}
        onChange={(field, value) =>
          dispatch({ type: "SET_INPUT", field, value })
        }
        onSubmit={handleSubmit}
        onUseExample={() => dispatch({ type: "USE_EXAMPLE" })}
        disabled={!isValid(state.inputs)}
        isGenerating={state.status === "generating"}
      />

      {state.status === "generating" && (
        <GenerationState
          rotatingLineIndex={state.rotatingLineIndex}
          slowThreshold={state.slowThreshold}
        />
      )}

      {state.review && (state.status === "complete" || state.status === "stale") && (
        <pre className="text-xs whitespace-pre-wrap bg-black/30 p-3 border border-[var(--rule)] overflow-auto">
          {JSON.stringify(state.review, null, 2)}
        </pre>
      )}

      {state.status === "error" && (
        <p className="text-muted text-sm">(error — inputs preserved)</p>
      )}

      {/* placeholder ref so TS knows it's used; used in item 14 for focus landing */}
      <span ref={firstHeadingRef as React.RefObject<HTMLSpanElement>} aria-hidden />
    </main>
  )
}
