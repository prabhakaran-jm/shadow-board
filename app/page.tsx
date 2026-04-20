"use client"

import { useEffect, useReducer, useRef } from "react"
import { reducer, initialState, isValid } from "@/lib/reducer"
import { BoardReview } from "@/lib/schema"
import { PageIntro } from "@/components/PageIntro"
import { BoardContextLine } from "@/components/BoardContextLine"
import { InputForm } from "@/components/InputForm"
import { GenerationState } from "@/components/GenerationState"
import { ReviewOutput } from "@/components/ReviewOutput"
import { ErrorState } from "@/components/ErrorState"

export default function Page() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const firstHeadingRef = useRef<HTMLHeadingElement | null>(null)

  // Rotation + slow-threshold timers while generating.
  useEffect(() => {
    if (state.status !== "generating") return

    const interval = setInterval(() => dispatch({ type: "ROTATE" }), 2000)
    const slowTimer = setTimeout(
      () => dispatch({ type: "SLOW_THRESHOLD" }),
      20000,
    )

    return () => {
      clearInterval(interval)
      clearTimeout(slowTimer)
    }
  }, [state.status])

  // Focus + scroll to first voice after successful generation.
  useEffect(() => {
    if (state.status !== "complete") return
    const heading = firstHeadingRef.current
    if (!heading) return
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    heading.scrollIntoView({
      block: "start",
      behavior: reduced ? "auto" : "smooth",
    })
    heading.focus({ preventScroll: true })
  }, [state.status])

  async function handleSubmit() {
    if (!isValid(state.inputs) || state.status === "generating") return
    dispatch({ type: "SUBMIT" })

    const floor = new Promise<void>((r) => setTimeout(r, 4000))
    const fetchCall = (async () => {
      try {
        const resp = await fetch("/api/generate", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(state.inputs),
        })
        if (!resp.ok) return { ok: false as const }
        const json = await resp.json()
        const parsed = BoardReview.safeParse(json.data)
        if (!parsed.success) return { ok: false as const }
        return { ok: true as const, review: parsed.data }
      } catch {
        return { ok: false as const }
      }
    })()

    const [, result] = await Promise.all([floor, fetchCall])
    if (!result.ok) {
      dispatch({ type: "GENERATION_FAILED" })
    } else {
      dispatch({ type: "GENERATION_SUCCESS", review: result.review })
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
        <ReviewOutput
          review={state.review}
          stale={state.status === "stale"}
          firstHeadingRef={firstHeadingRef}
        />
      )}

      {state.status === "error" && <ErrorState />}
    </main>
  )
}
