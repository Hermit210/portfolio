import ExternalLink from '@/components/ExternalLink'
import { interests, links, site } from '@/lib/content'

export default function Hero() {
  return (
    <section aria-labelledby="intro-heading" className="pb-14 pt-16 sm:pb-16 sm:pt-24">
      <h1 id="intro-heading" className="text-[1.75rem] font-medium leading-tight tracking-tight sm:text-[2rem]">
        {site.name}
      </h1>
      <p className="mt-1 text-muted">{site.role}</p>

      <p className="mt-8 max-w-[36rem] text-[1.0625rem] leading-relaxed">
        Hi, I’m Saloni — a developer and independent Web3 security researcher interested in building,
        understanding, and securing decentralized systems. Most of my work lives on Solana, with a growing
        focus on EVM smart contract security.
      </p>

      <dl className="mt-8 grid grid-cols-[6.5rem_1fr] gap-y-2 text-[15px]">
        <dt className="text-muted">Interests</dt>
        <dd>{interests.join(', ')}</dd>
        <dt className="text-muted">Based in</dt>
        <dd>{site.location}</dd>
        <dt className="text-muted">Elsewhere</dt>
        <dd className="flex flex-wrap gap-x-4 gap-y-1">
          <ExternalLink href={`mailto:${links.email}`}>Email</ExternalLink>
          <ExternalLink href={links.github}>GitHub</ExternalLink>
          <ExternalLink href={links.linkedin}>LinkedIn</ExternalLink>
          <ExternalLink href={links.x}>X</ExternalLink>
        </dd>
      </dl>
    </section>
  )
}
