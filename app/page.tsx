"use client"

import { useReducer, useRef } from "react"
import { reducer, initialState, isValid } from "@/lib/reducer"
import { BoardReview } from "@/lib/schema"
import { PageIntro } from "@/components/PageIntro"
import { BoardContextLine } from "@/components/BoardContextLine"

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

      {/* Temporary form — replaced in item 8 with <InputForm /> */}
      <section className="space-y-3">
        <textarea
          className="w-full bg-black/30 border border-[var(--rule)] p-2 text-sm"
          rows={3}
          placeholder="decision (20+ chars)"
          value={state.inputs.decision}
          onChange={(e) =>
            dispatch({ type: "SET_INPUT", field: "decision", value: e.target.value })
          }
        />
        <textarea
          className="w-full bg-black/30 border border-[var(--rule)] p-2 text-sm"
          rows={2}
          placeholder="options (15+ chars)"
          value={state.inputs.options}
          onChange={(e) =>
            dispatch({ type: "SET_INPUT", field: "options", value: e.target.value })
          }
        />
        <textarea
          className="w-full bg-black/30 border border-[var(--rule)] p-2 text-sm"
          rows={2}
          placeholder="stakes (15+ chars)"
          value={state.inputs.stakes}
          onChange={(e) =>
            dispatch({ type: "SET_INPUT", field: "stakes", value: e.target.value })
          }
        />
        <button
          className="bg-gray-200 text-black px-3 py-1 text-sm disabled:opacity-50"
          disabled={!isValid(state.inputs) || state.status === "generating"}
          onClick={handleSubmit}
        >
          {state.status === "generating" ? "generating..." : "generate"}
        </button>
      </section>

      {state.status === "generating" && (
        <p className="text-muted text-sm">generating…</p>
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
