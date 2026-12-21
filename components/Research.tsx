import Section from '@/components/Section'
import { researchAreas } from '@/lib/content'

export default function Research() {
  return (
    <Section id="research" title="Research">
      <p className="max-w-[36rem] leading-relaxed">
        What I’m studying now. Learning topics, not audit findings.
      </p>

      <dl className="mt-5 space-y-2 text-[15px]">
        {researchAreas.map((area) => (
          <div key={area.title} className="grid gap-1 sm:grid-cols-[9rem_1fr]">
            <dt className="text-muted">{area.title}</dt>
            <dd>
              {area.topics.join(' · ')}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
