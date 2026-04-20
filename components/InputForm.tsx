"use client"

import { KeyboardEvent } from "react"
import type { Inputs } from "@/lib/reducer"
import { formLabels, placeholders, buttonLabels } from "@/lib/copy"

type Props = {
  inputs: Inputs
  onChange: (field: keyof Inputs, value: string) => void
  onSubmit: () => void
  onUseExample: () => void
  disabled: boolean
  isGenerating: boolean
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"

const textareaCls = `w-full bg-transparent border border-[var(--rule)] rounded-md p-3 text-primary placeholder:text-muted/70 font-serif leading-relaxed resize-none ${focusRing} read-only:opacity-75 read-only:cursor-default`

export function InputForm({
  inputs,
  onChange,
  onSubmit,
  onUseExample,
  disabled,
  isGenerating,
}: Props) {
  function onKeyDown(e: KeyboardEvent<HTMLFormElement>) {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault()
      if (!disabled && !isGenerating) onSubmit()
    }
  }

  return (
    <form
      className="space-y-6"
      onKeyDown={onKeyDown}
      onSubmit={(e) => {
        e.preventDefault()
        if (!disabled && !isGenerating) onSubmit()
      }}
    >
      <div className="space-y-2">
        <label className="block text-sm text-muted" htmlFor="decision">
          {formLabels.decision}
        </label>
        <textarea
          id="decision"
          rows={4}
          className={textareaCls}
          placeholder={placeholders.decision}
          value={inputs.decision}
          onChange={(e) => onChange("decision", e.target.value)}
          readOnly={isGenerating}
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm text-muted" htmlFor="options">
          {formLabels.options}
        </label>
        <textarea
          id="options"
          rows={3}
          className={textareaCls}
          placeholder={placeholders.options}
          value={inputs.options}
          onChange={(e) => onChange("options", e.target.value)}
          readOnly={isGenerating}
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm text-muted" htmlFor="stakes">
          {formLabels.stakes}
        </label>
        <textarea
          id="stakes"
          rows={3}
          className={textareaCls}
          placeholder={placeholders.stakes}
          value={inputs.stakes}
          onChange={(e) => onChange("stakes", e.target.value)}
          readOnly={isGenerating}
        />
      </div>

      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          type="button"
          className={`text-sm text-muted hover:text-primary transition-colors ${focusRing}`}
          onClick={onUseExample}
          disabled={isGenerating}
        >
          {buttonLabels.useExample}
        </button>
        <button
          type="submit"
          className={`bg-[var(--text-primary)] text-[var(--bg-canvas)] px-5 py-2 text-sm font-medium rounded-md disabled:opacity-40 disabled:cursor-not-allowed transition-opacity ${focusRing}`}
          disabled={disabled || isGenerating}
        >
          {buttonLabels.generate}
        </button>
      </div>
    </form>
  )
}
