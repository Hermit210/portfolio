import Section from '@/components/Section'
import Timeline from '@/components/Timeline'
import { achievements, memberships } from '@/lib/content'

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <Timeline items={[...achievements, { period: 'Member', title: memberships.join(' · ') }]} />
    </Section>
  )
}
