import Section from '@/components/Section'
import { community, experience } from '@/lib/content'

export default function Experience() {
  return (
    <Section id="experience" title="Experience & achievements">
      <ol className="space-y-2.5">
        {experience.map((item) => (
          <li key={`${item.period}-${item.title}`} className="grid gap-1 sm:grid-cols-[9rem_1fr]">
            <span className="text-[15px] tabular-nums text-faint">{item.period}</span>
            <p className="leading-relaxed">
              <span className="font-medium">{item.title}</span>
              <span className="text-muted"> — {item.detail}</span>
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-5 grid gap-1 text-[15px] sm:grid-cols-[9rem_1fr]">
        <h3 className="text-muted">Community</h3>
        <p>{community.join(' · ')}</p>
      </div>
    </Section>
  )
}
