import ExternalLink from '@/components/ExternalLink'
import { links, site, stack } from '@/lib/content'

export default function Hero() {
  return (
    <section id="about" aria-labelledby="intro-heading" className="pb-6 pt-8 sm:pt-12">
      <h1 id="intro-heading" className="text-[1.75rem] font-medium leading-tight tracking-tight">
        {site.name}
      </h1>
      <p className="mt-1 text-muted">
        {site.role} · {site.location}
      </p>
      <p className="mt-4 leading-relaxed">I build full-stack dApps across Solana and EVM chains, and study smart contract security.</p>
      <p className="mt-1 text-[15px] text-muted">{stack.join(' · ')}</p>
      <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[15px]">
        <ExternalLink href={`mailto:${links.email}`}>Email</ExternalLink>
        <ExternalLink href={links.github}>GitHub</ExternalLink>
        <ExternalLink href={links.linkedin}>LinkedIn</ExternalLink>
        <ExternalLink href={links.x}>X</ExternalLink>
      </p>
    </section>
  )
}
