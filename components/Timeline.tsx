import ExternalLink from '@/components/ExternalLink'
import type { TimelineItem } from '@/lib/content'

type TimelineProps = {
  items: TimelineItem[]
  /** Width of the period column on wider screens. */
  wide?: boolean
}

/** One line per entry: period, then title and a short detail. */
export default function Timeline({ items, wide = false }: TimelineProps) {
  const cols = wide ? 'grid-cols-1 sm:grid-cols-[10rem_1fr]' : 'grid-cols-[2.75rem_1fr] sm:grid-cols-[3rem_1fr]'
  return (
    <ul className={wide ? 'space-y-2 sm:space-y-1' : 'space-y-1'}>
      {items.map((item) => (
        <li key={item.title} className={`grid gap-x-3 leading-relaxed ${cols}`}>
          <span className="text-sm tabular-nums text-faint sm:whitespace-nowrap sm:leading-relaxed">
            {item.period ?? ''}
          </span>
          <span>
            {item.href ? (
              <ExternalLink href={item.href} className="link font-medium">
                {item.title}
              </ExternalLink>
            ) : (
              <span className="font-medium">{item.title}</span>
            )}
            {item.detail && <span className="text-muted"> · {item.detail}</span>}
          </span>
        </li>
      ))}
    </ul>
  )
}
