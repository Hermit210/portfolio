import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  title: string
  children: ReactNode
}

/** A compact section: label in a left column on wider screens, content on the right. */
export default function Section({ id, title, children }: SectionProps) {
  const headingId = `${id}-heading`
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="grid gap-2 border-t border-rule py-7 sm:grid-cols-[8rem_1fr] sm:gap-6"
    >
      <h2 id={headingId} className="text-xs font-semibold uppercase tracking-[0.08em] text-accent sm:pt-1.5">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}
