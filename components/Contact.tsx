import ExternalLink from '@/components/ExternalLink'
import Section from '@/components/Section'
import { links } from '@/lib/content'

const channels = [
  { label: 'Email', value: links.email, href: `mailto:${links.email}` },
  { label: 'GitHub', value: 'Hermit210', href: links.github },
  { label: 'LinkedIn', value: 'salonikhan', href: links.linkedin },
  { label: 'X', value: '@Saloniii0987', href: links.x },
]

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="leading-relaxed">Open to collaborations. Reach me on any of these:</p>
      <ul className="mt-2 space-y-1 text-[15px]">
        {channels.map((c) => (
          <li key={c.label} className="grid grid-cols-[5.5rem_1fr] gap-2">
            <span className="text-muted">{c.label}</span>
            <span className="min-w-0 break-words">
              <ExternalLink href={c.href}>{c.value}</ExternalLink>
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
