import type { DecisionBrief as Brief } from "@/lib/schema"
import { briefLabels } from "@/lib/copy"
import { CopyBriefButton } from "./CopyBriefButton"

type Props = {
  brief: Brief
  stale: boolean
}

export function DecisionBrief({ brief, stale }: Props) {
  return (
    <section
      className={
        "mt-20 border-t border-[var(--rule)] pt-12 bg-[var(--bg-brief)] rounded-md px-8 py-10 " +
        (stale ? "text-stale" : "text-primary")
      }
    >
      <header className="flex items-center justify-between gap-4 pb-6">
        <p className="text-sm tracking-[0.12em] uppercase text-muted font-medium">
          {briefLabels.section}
        </p>
        <CopyBriefButton brief={brief} />
      </header>

      <div className="space-y-8">
        <Part label={briefLabels.core_tension} body={brief.core_tension} />
        <Part
          label={briefLabels.load_bearing_assumption}
          body={brief.load_bearing_assumption}
        />
        <Part
          label={briefLabels.what_needs_validation}
          body={brief.what_needs_validation}
        />
        <Part
          label={briefLabels.decision_reframed}
          body={brief.decision_reframed}
        />
      </div>
    </section>
  )
}

function Part({ label, body }: { label: string; body: string }) {
  return (
    <div className="space-y-2">
      <p className="text-xs tracking-[0.08em] uppercase text-muted">{label}</p>
      <p className="font-serif text-[1.125rem] sm:text-[1.25rem] leading-[1.6]">{body}</p>
    </div>
  )
}
