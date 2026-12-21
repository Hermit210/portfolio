import Section from '@/components/Section'
import { community, experience } from '@/lib/content'

export default function Experience() {
  return (
    <Section id="experience" title="Achievements">
      <ul className="space-y-1.5">
        {experience.map((item) => (
          <li key={`${item.period}-${item.title}`} className="grid grid-cols-[5.5rem_1fr] gap-2 leading-relaxed">
            <span className="text-[15px] tabular-nums text-faint">{item.period}</span>
            <span>
              <span className="font-medium">{item.title}</span>
              <span className="text-muted"> — {item.detail}</span>
            </span>
          </li>
        ))}
        <li className="grid grid-cols-[5.5rem_1fr] gap-2 leading-relaxed">
          <span className="text-[15px] text-faint">Community</span>
          <span className="text-muted">{community.join(' · ')}</span>
        </li>
      </ul>
    </Section>
  )
}
