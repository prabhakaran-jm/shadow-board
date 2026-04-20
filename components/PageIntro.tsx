import { pageIntro } from "@/lib/copy"

export function PageIntro() {
  return (
    <header className="space-y-4">
      <h1 className="font-serif text-4xl font-semibold tracking-tight text-primary">
        {pageIntro.h1}
      </h1>
      <p className="text-primary text-lg">{pageIntro.tagline}</p>
      <p className="text-muted leading-relaxed max-w-prose">
        {pageIntro.framing}
      </p>
    </header>
  )
}
