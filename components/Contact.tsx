import ExternalLink from '@/components/ExternalLink'
import Section from '@/components/Section'
import { links } from '@/lib/content'

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="flex flex-wrap gap-x-4 gap-y-1 leading-relaxed">
        <ExternalLink href={`mailto:${links.email}`}>{links.email}</ExternalLink>
        <ExternalLink href={links.github}>GitHub</ExternalLink>
        <ExternalLink href={links.linkedin}>LinkedIn</ExternalLink>
        <ExternalLink href={links.x}>X</ExternalLink>
      </p>
    </Section>
  )
}
