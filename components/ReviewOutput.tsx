import type { Ref } from "react"
import type { BoardReview } from "@/lib/schema"
import { VoiceSection } from "./VoiceSection"
import { DecisionBrief } from "./DecisionBrief"
import { voiceOrder, voices, staleNote } from "@/lib/copy"

type Props = {
  review: BoardReview
  stale: boolean
  firstHeadingRef?: Ref<HTMLHeadingElement>
}

export function ReviewOutput({ review, stale, firstHeadingRef }: Props) {
  return (
    <section
      className={
        "fade-in-slow space-y-0 " + (stale ? "text-stale" : "text-primary")
      }
    >
      {stale && (
        <p
          className="text-sm italic text-muted mb-6"
          role="status"
          aria-live="polite"
        >
          {staleNote}
        </p>
      )}

      {voiceOrder.map((key, i) => (
        <VoiceSection
          key={key}
          label={voices[key].label}
          lens={voices[key].lens}
          voice={review[key]}
          headingRef={i === 0 ? firstHeadingRef : undefined}
          withTopRule={i > 0}
        />
      ))}

      <DecisionBrief brief={review.decision_brief} stale={stale} />
    </section>
  )
}
