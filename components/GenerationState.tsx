"use client"

import {
  headlineDefault,
  headlineSlow,
  rotatingLines,
  slowLine,
} from "@/lib/copy"

type Props = {
  rotatingLineIndex: number
  slowThreshold: boolean
}

export function GenerationState({ rotatingLineIndex, slowThreshold }: Props) {
  const headline = slowThreshold ? headlineSlow : headlineDefault
  const line = slowThreshold ? slowLine : rotatingLines[rotatingLineIndex]

  return (
    <section
      role="status"
      aria-live="polite"
      className="space-y-3 py-4"
    >
      <p className="font-serif text-xl text-primary">{headline}</p>
      <div
        key={slowThreshold ? "slow" : rotatingLineIndex}
        aria-hidden="true"
        className="text-muted italic fade-in"
      >
        {line}
      </div>
    </section>
  )
}
