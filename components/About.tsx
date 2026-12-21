import Section from '@/components/Section'
import { stack } from '@/lib/content'

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-[36rem] space-y-5 leading-relaxed">
        <p>
          I like shipping things into existence — mostly on Solana, where I build programs in Rust and Anchor
          and the TypeScript applications around them. Lately that has extended to EVM work, including Uniswap
          v4 hooks in Solidity.
        </p>
        <p>
          Building made me curious about how these systems fail. I’m studying smart contract security the
          practical way: reading code closely, working through exercises, writing tests that try to break
          invariants, and using AI tools to speed up research — while checking every conclusion by hand.
        </p>
      </div>

      <dl className="mt-10 space-y-3 text-[15px]">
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
