import type { DecisionBrief as Brief } from "@/lib/schema"

type Props = {
  brief: Brief
  stale: boolean
}

// Minimal stub — full implementation lands in item 11.
export function DecisionBrief({ brief }: Props) {
  return (
    <section className="mt-16 border-t border-[var(--rule)] pt-12">
      <p className="text-xs tracking-[0.08em] uppercase text-muted">
        Decision Brief
      </p>
      <div className="mt-6 space-y-4 font-serif text-[1.125rem] leading-[1.65] text-primary">
        <p>{brief.core_tension}</p>
        <p>{brief.load_bearing_assumption}</p>
        <p>{brief.what_needs_validation}</p>
        <p>{brief.decision_reframed}</p>
      </div>
    </section>
  )
}
