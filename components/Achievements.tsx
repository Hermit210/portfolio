import Section from '@/components/Section'
import Timeline from '@/components/Timeline'
import { achievements, memberships } from '@/lib/content'

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <Timeline items={achievements} />
      <p className="mt-2 text-[15px] text-muted">
        Member of {memberships.slice(0, -1).join(', ')} and {memberships[memberships.length - 1]}.
      </p>
    </Section>
  )
}
