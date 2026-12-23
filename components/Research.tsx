import Section from '@/components/Section'
import { researchTopics } from '@/lib/content'

export default function Research() {
  return (
    <Section id="research" title="Research">
      <p className="leading-relaxed">
        I’m studying smart contract security: {researchTopics.join(', ').replace(/, ([^,]*)$/, ' and $1')}.
      </p>
    </Section>
  )
}
