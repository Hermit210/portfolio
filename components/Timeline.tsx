import ExternalLink from '@/components/ExternalLink'
import type { TimelineItem } from '@/lib/content'

/** One line per entry: period on the left, title and short detail on the right. */
export default function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li key={`${item.period}-${item.title}`} className="grid grid-cols-[5.5rem_1fr] gap-2 leading-relaxed sm:grid-cols-[10rem_1fr]">
          <span className="text-sm tabular-nums text-faint sm:whitespace-nowrap">{item.period}</span>
          <span>
            {item.href ? (
              <ExternalLink href={item.href} className="link font-medium">
                {item.title}
              </ExternalLink>
            ) : (
              <span className="font-medium">{item.title}</span>
            )}
            {item.detail && <span className="text-muted"> — {item.detail}</span>}
          </span>
        </li>
      ))}
    </ul>
  )
}
