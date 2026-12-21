import Section from '@/components/Section'
import { researchTopics } from '@/lib/content'

export default function Research() {
  return (
    <Section id="research" title="Research">
      <p className="leading-relaxed">{researchTopics.join(' · ')}</p>
      <p className="mt-1 text-[15px] text-muted">Topics I’m studying — not audit findings.</p>
    </Section>
  )
}
