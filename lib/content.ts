/**
 * Single source of truth for portfolio content.
 *
 * Everything here comes from the previous version of this site or from the
 * public README / metadata of the linked GitHub repositories. Keep it that
 * way: do not add claims that cannot be verified from a linked source.
 */

export const site = {
  name: 'Saloni Khan',
  url: 'https://salonicom.vercel.app',
  role: 'Developer & Web3 security researcher',
  description:
    'Saloni Khan is a developer and independent Web3 security researcher working on Solana, EVM smart contracts and full-stack applications.',
  location: 'Gujarat, India',
}

export const links = {
  email: 'saloni564321@gmail.com',
  github: 'https://github.com/Hermit210',
  linkedin: 'https://www.linkedin.com/in/salonikhan',
  x: 'https://x.com/Saloniii0987',
}

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const interests = [
  'Web3 security',
  'Solana',
  'EVM smart contracts',
  'Full-stack development',
]

export const stack = {
  'Smart contracts': ['Rust', 'Anchor', 'Solidity', 'Uniswap v4 hooks'],
  'Application': ['TypeScript', 'React', 'Next.js', 'Node.js', 'Tailwind CSS'],
  'Data': ['PostgreSQL', 'TimescaleDB'],
}

export type Project = {
  name: string
  description: string
  stack: string[]
  github: string
  demo?: string
  note?: string
}

export const projects: Project[] = [
  {
    name: 'Bridge Radar',
    description:
      'Real-time bridge-health intelligence for Solana. Tracks bridges with a Solana leg using five independent detectors — parity, outflow anomalies, signer changes, frontend drift and oracle staleness — with an on-chain oracle, public SDKs and alerts.',
    stack: ['Rust', 'TypeScript', 'Anchor', 'PostgreSQL', 'TimescaleDB'],
    github: 'https://github.com/Hermit210/Bridge-radar-',
    note: 'Open source',
  },
  {
    name: 'CuratorBond',
    description:
      'A Uniswap v4 hook that holds liquidity curators accountable: curators post a bond, earn performance fees only when they beat a passive benchmark, and are slashed on negative alpha.',
    stack: ['Solidity', 'Uniswap v4', 'TypeScript', 'React', 'Wagmi'],
    github: 'https://github.com/Hermit210/CuratorBond',
    demo: 'https://curatorbond.vercel.app/',
  },
  {
    name: 'TimeVault',
    description:
      'A non-custodial dead-man switch for Solana tokens. Owners check in periodically; if they go quiet past their timeout, only their chosen beneficiary can claim the assets.',
    stack: ['Rust', 'Anchor', 'TypeScript'],
    github: 'https://github.com/Hermit210/time-vault-',
    note: 'Devnet · unaudited',
  },
  {
    name: 'G-Link',
    description:
      'Send gold as easily as sending a link. Shareable gold links and wedding blessing registries, built on the Oro GRAIL API.',
    stack: ['Node.js', 'Express', 'JavaScript', 'Oro GRAIL API'],
    github: 'https://github.com/Hermit210/GLinkk',
  },
  {
    name: 'Xandeum pNode Analytics',
    description:
      'A real-time dashboard for Xandeum pNodes on DevNet, built on public pRPC endpoints — node activity, version distribution and network health.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Recharts'],
    github: 'https://github.com/Hermit210/Xandeum',
    demo: 'https://xandeuma.vercel.app/',
  },
]

/** Areas of study. These are learning topics, not audit findings. */
export const researchAreas = [
  {
    title: 'Solana programs',
    topics: ['PDA derivation and seed validation', 'Account ownership and signer checks', 'Anchor constraints'],
  },
  {
    title: 'EVM smart contracts',
    topics: ['Reentrancy', 'Access control', 'Arithmetic and accounting errors', 'Flash-loan and oracle manipulation'],
  },
  {
    title: 'Methodology',
    topics: ['Invariant and fuzz testing', 'Manual review workflows', 'AI-assisted code review'],
  },
]

export type ExperienceItem = {
  period: string
  title: string
  detail: string
}

export const experience: ExperienceItem[] = [
  {
    period: '2026',
    title: 'Solana Foundation India grant',
    detail: 'Selected for a $5,000, 12-week grant to build Bridge Radar.',
  },
  {
    period: '2026',
    title: 'Solana Turbine',
    detail: 'Completed Turbine, the Solana core builder program.',
  },
  {
    period: '2025',
    title: 'Oro grant',
    detail: 'Received a $500 grant from Oro for Bridge Radar.',
  },
  {
    period: '2025',
    title: 'CoinDCX Maxis — content creator',
    detail: 'Creating Web3 literacy content for Indian crypto audiences.',
  },
  {
    period: '2024 — now',
    title: 'Independent blockchain developer',
    detail: 'Building Solana programs and decentralized applications.',
  },
  {
    period: '2024',
    title: 'Amazon student internship program',
    detail: 'Selected as a student for Amazon’s internship program in India.',
  },
]

export const community = [
  'Organised MetaMask community events',
  'The Dojo Collective',
  'Dev3Pack',
  'Women in She-Fi',
]
