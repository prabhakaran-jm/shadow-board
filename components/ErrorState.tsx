import { errorMessage } from "@/lib/copy"

export function ErrorState() {
  return (
    <section
      role="alert"
      aria-live="assertive"
      className="py-6 border-t border-[var(--rule)] mt-6"
    >
      <p className="font-serif text-[1.125rem] text-primary leading-[1.65]">
        {errorMessage}
      </p>
    </section>
  )
}
