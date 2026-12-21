import Section from '@/components/Section'
import { community, experience } from '@/lib/content'

export default function Experience() {
  return (
    <Section id="experience" title="Experience & recognition">
      <ol className="space-y-6">
        {experience.map((item) => (
          <li key={`${item.period}-${item.title}`} className="grid gap-1 sm:grid-cols-[9rem_1fr]">
            <span className="text-[15px] tabular-nums text-faint">{item.period}</span>
            <div>
              <h3 className="font-medium">{item.title}</h3>
              <p className="mt-0.5 leading-relaxed text-muted">{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-1 text-[15px] sm:grid-cols-[9rem_1fr]">
        <h3 className="text-muted">Community</h3>
        <p>{community.join(' · ')}</p>
      </div>
    </Section>
  )
}
