import Section from '@/components/Section'
import { stack } from '@/lib/content'

export default function About() {
  return (
    <Section id="about" title="About">
      <p className="leading-relaxed">
        I ship Solana programs and full-stack apps, and learn how they break.
      </p>
      <p className="mt-1 text-[15px] text-muted">{stack.join(' · ')}</p>
    </Section>
  )
}
