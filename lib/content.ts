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
      'Real-time health monitoring for Solana bridges, with an on-chain oracle, SDKs and alerts.',
    stack: ['Rust', 'Anchor', 'TypeScript'],
    github: 'https://github.com/Hermit210/Bridge-radar-',
    note: 'Open source',
  },
  {
    name: 'CuratorBond',
    description:
      'Uniswap v4 hook where curators post a bond, earn fees only when they outperform, and get slashed when they don’t.',
    stack: ['Solidity', 'Uniswap v4', 'React'],
    github: 'https://github.com/Hermit210/CuratorBond',
    demo: 'https://curatorbond.vercel.app/',
  },
  {
    name: 'TimeVault',
    description:
      'Inheritance for Solana tokens: miss your check-in and your beneficiary can claim.',
    stack: ['Rust', 'Anchor', 'TypeScript'],
    github: 'https://github.com/Hermit210/time-vault-',
    note: 'Devnet · unaudited',
  },
  {
    name: 'G-Link',
    description:
      'Send gold as a link, plus wedding gift registries. Built on Oro GRAIL.',
    stack: ['Node.js', 'Express'],
    github: 'https://github.com/Hermit210/GLinkk',
  },
  {
    name: 'Xandeum pNode Analytics',
    description:
      'Live dashboard for Xandeum pNodes on DevNet.',
    stack: ['Next.js', 'TypeScript'],
    github: 'https://github.com/Hermit210/Xandeum',
    demo: 'https://xandeuma.vercel.app/',
  },
]

/** Areas of study. These are learning topics, not audit findings. */
export const researchAreas = [
  { title: 'Solana', topics: ['PDA security', 'Account and signer checks'] },
  { title: 'EVM', topics: ['Reentrancy', 'Access control', 'Accounting bugs', 'Flash loans'] },
  { title: 'Methods', topics: ['Invariant testing', 'Manual review', 'AI-assisted review'] },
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
    detail: '$5,000, 12-week grant for Bridge Radar.',
  },
  {
    period: '2026',
    title: 'Solana Turbine',
    detail: 'Completed the Solana core builder program.',
  },
  {
    period: '2025',
    title: 'Oro grant',
    detail: '$500 grant for Bridge Radar.',
  },
  {
    period: '2025',
    title: 'CoinDCX Maxis creator',
    detail: 'Web3 education content for Indian audiences.',
  },
  {
    period: '2024 — now',
    title: 'Independent blockchain developer',
    detail: 'Solana programs and dApps.',
  },
  {
    period: '2024',
    title: 'Amazon internship program',
    detail: 'Selected for Amazon’s student program in India.',
  },
]

export const community = [
  'MetaMask event organiser',
  'The Dojo Collective',
  'Dev3Pack',
  'Women in She-Fi',
]
