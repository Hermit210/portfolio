import Section from '@/components/Section'
import { stack } from '@/lib/content'

export default function About() {
  return (
    <Section id="about" title="About">
      <p className="max-w-[36rem] leading-relaxed">
        I ship Solana programs and full-stack apps, and now learn how they break.
      </p>

      <dl className="mt-5 space-y-2 text-[15px]">
        {Object.entries(stack).map(([group, items]) => (
          <div key={group} className="grid gap-1 sm:grid-cols-[9rem_1fr]">
            <dt className="text-muted">{group}</dt>
            <dd>{items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
