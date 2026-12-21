import Section from '@/components/Section'
import { researchAreas } from '@/lib/content'

export default function Research() {
  return (
    <Section id="research" title="Research">
      <p className="max-w-[36rem] leading-relaxed">
        I’m early in my security research. These are the areas I’m currently studying through code review,
        exercises and testing. They are areas of study — not audit engagements or disclosed findings.
      </p>

      <dl className="mt-10 space-y-6 text-[15px]">
        {researchAreas.map((area) => (
          <div key={area.title} className="grid gap-1 sm:grid-cols-[9rem_1fr]">
            <dt className="text-muted">{area.title}</dt>
            <dd>
              <ul className="space-y-1">
                {area.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
