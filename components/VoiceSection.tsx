import type { Ref } from "react"
import type { VoiceReview } from "@/lib/schema"

type Props = {
  label: string
  lens: string
  voice: VoiceReview
  headingRef?: Ref<HTMLHeadingElement>
  withTopRule: boolean
}

export function VoiceSection({ label, lens, voice, headingRef, withTopRule }: Props) {
  return (
    <section
      className={
        (withTopRule ? "border-t border-[var(--rule)] pt-12 " : "") +
        "pb-4"
      }
    >
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="text-xs tracking-[0.08em] uppercase text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-canvas)] rounded"
      >
        {label}
      </h2>
      <p className="mt-1 text-sm italic text-muted">{lens}</p>
      <p className="mt-6 font-serif text-[1.25rem] sm:text-[1.5rem] leading-snug font-semibold">
        {voice.position_statement}
      </p>
      <p className="mt-4 font-serif text-[1rem] sm:text-[1.125rem] leading-[1.65]">
        {voice.supporting_body}
      </p>
    </section>
  )
}
