import Section from '@/components/Section'
import { researchTopics } from '@/lib/content'

export default function Research() {
  return (
    <Section id="research" title="Research">
      <p className="leading-relaxed">
        Learning smart contract security: {researchTopics.join(', ')}.
      </p>
    </Section>
  )
}
