import ExternalLink from '@/components/ExternalLink'
import Section from '@/components/Section'
import { links } from '@/lib/content'

export default function Contact() {
  const channels = [
    { label: 'Email', value: links.email, href: `mailto:${links.email}` },
    { label: 'GitHub', value: 'Hermit210', href: links.github },
    { label: 'LinkedIn', value: 'salonikhan', href: links.linkedin },
    { label: 'X', value: '@Saloniii0987', href: links.x },
  ]

  return (
    <Section id="contact" title="Contact">
      <p className="max-w-[36rem] leading-relaxed">
        I’m open to conversations about Solana development, smart contract security and collaborations.
        Email is the best way to reach me.
      </p>

      <dl className="mt-8 space-y-2 text-[15px]">
        {channels.map((c) => (
          <div key={c.label} className="grid grid-cols-[6.5rem_1fr] sm:grid-cols-[9rem_1fr]">
            <dt className="text-muted">{c.label}</dt>
            <dd className="min-w-0 break-words">
              <ExternalLink href={c.href}>{c.value}</ExternalLink>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
