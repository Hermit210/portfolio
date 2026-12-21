import type { ReactNode } from 'react'

type ExternalLinkProps = {
  href: string
  children: ReactNode
  className?: string
  'aria-label'?: string
}

/** Link that opens outside the site in a new tab (mailto opens normally). */
export default function ExternalLink({ href, children, className = 'link', ...rest }: ExternalLinkProps) {
  const isMail = href.startsWith('mailto:')
  return (
    <a
      href={href}
      className={className}
      {...(isMail ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
      {...rest}
    >
      {children}
    </a>
  )
}
