import { site, stack } from '@/lib/content'

export default function Hero() {
  return (
    <section id="about" aria-labelledby="intro-heading" className="pb-10 pt-10 sm:pb-12 sm:pt-14">
      <h1 id="intro-heading" className="text-[2rem] font-medium leading-tight tracking-tight">
        {site.name}
      </h1>
      <p className="mt-1 text-muted">
        {site.role} · {site.location}
      </p>
      <p className="mt-3 leading-relaxed">
        I build full-stack dApps across multiple blockchains, with a focus on smart contract security.
      </p>
      <p className="mt-2 text-[15px] text-muted">{stack.join(' · ')}</p>
    </section>
  )
}
