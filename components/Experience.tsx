import Section from '@/components/Section'
import Timeline from '@/components/Timeline'
import { experience } from '@/lib/content'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <Timeline items={experience} wide />
    </Section>
  )
}
