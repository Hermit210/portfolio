import ExternalLink from '@/components/ExternalLink'
import Section from '@/components/Section'
import { links } from '@/lib/content'

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="leading-relaxed">
        Open to collaborations — <ExternalLink href={`mailto:${links.email}`}>{links.email}</ExternalLink>
      </p>
    </Section>
  )
}
