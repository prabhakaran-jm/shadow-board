"use client"

import { useState } from "react"
import type { DecisionBrief as Brief } from "@/lib/schema"
import { formatBrief, buttonLabels } from "@/lib/copy"

type LabelState = "default" | "copied" | "failed"

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-brief)]"

export function CopyBriefButton({ brief }: { brief: Brief }) {
  const [labelState, setLabelState] = useState<LabelState>("default")

  async function onClick(e: React.MouseEvent<HTMLButtonElement>) {
    // preventDefault keeps focus on the button
    e.preventDefault()
    try {
      await navigator.clipboard.writeText(formatBrief(brief))
      setLabelState("copied")
    } catch {
      setLabelState("failed")
    }
    setTimeout(() => setLabelState("default"), 2000)
  }

  const label =
    labelState === "copied"
      ? buttonLabels.copyBriefCopied
      : labelState === "failed"
        ? buttonLabels.copyBriefFailed
        : buttonLabels.copyBriefDefault

  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-xs tracking-[0.08em] uppercase text-muted hover:text-primary transition-colors px-2 py-1 rounded ${focusRing}`}
    >
      <span aria-live="polite">{label}</span>
    </button>
  )
}
