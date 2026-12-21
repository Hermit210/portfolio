import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  title: string
  children: ReactNode
}

/** A page section: small heading above the content, hairline rule on top. */
export default function Section({ id, title, children }: SectionProps) {
  const headingId = `${id}-heading`
  return (
    <section id={id} aria-labelledby={headingId} className="border-t border-rule py-14 sm:py-16">
      <h2 id={headingId} className="mb-8 text-sm font-medium text-muted">
        {title}
      </h2>
      {children}
    </section>
  )
}
