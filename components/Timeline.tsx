import ExternalLink from '@/components/ExternalLink'
import type { TimelineItem } from '@/lib/content'

type TimelineProps = {
  items: TimelineItem[]
  /** Use a wider period column, for date ranges. */
  wide?: boolean
}

function Sentence({ item }: { item: TimelineItem }) {
  const i = item.text.indexOf(item.highlight)
  if (i === -1) return <>{item.text}</>
  const strong = item.href ? (
    <ExternalLink href={item.href} className="link font-medium">
      {item.highlight}
    </ExternalLink>
  ) : (
    <span className="font-medium">{item.highlight}</span>
  )
  return (
    <>
      {item.text.slice(0, i)}
      {strong}
      {item.text.slice(i + item.highlight.length)}
    </>
  )
}

/** One short sentence per entry, with an optional period on the left. */
export default function Timeline({ items, wide = false }: TimelineProps) {
  const cols = wide ? 'grid-cols-1 sm:grid-cols-[10.5rem_1fr]' : 'grid-cols-[3rem_1fr] sm:grid-cols-[3.5rem_1fr]'
  return (
    <ul className={wide ? 'space-y-2 sm:space-y-1.5' : 'space-y-1.5'}>
      {items.map((item) => (
        <li key={item.text} className={`grid gap-x-3 leading-relaxed ${cols}`}>
          <span className="text-[15px] tabular-nums text-faint sm:whitespace-nowrap sm:leading-relaxed">
            {item.period ?? ''}
          </span>
          <span className="text-muted [&_.font-medium]:text-[var(--fg)]">
            <Sentence item={item} />
          </span>
        </li>
      ))}
    </ul>
  )
}
