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
  role: 'Full-stack dApp & blockchain developer',
  description:
    'Saloni Khan is a full-stack dApp and blockchain developer building on Solana and EVM chains, with a focus on smart contract security.',
  location: 'Gujarat, India',
}

export const links = {
  email: 'saloni564321@gmail.com',
  github: 'https://github.com/Hermit210',
  linkedin: 'https://www.linkedin.com/in/salonikhan',
  x: 'https://x.com/Saloniii0987',
}

export const navItems = [
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

export const stack = ['Solidity', 'Rust', 'Anchor', 'TypeScript', 'React', 'Next.js', 'Node.js']

export type Project = {
  name: string
  description: string
  github: string
  demo?: string
}

export const projects: Project[] = [
  {
    name: 'Bridge Radar',
    description: 'Live health monitoring for Solana bridges.',
    github: 'https://github.com/Hermit210/Bridge-radar-',
  },
  {
    name: 'CuratorBond',
    description: 'Uniswap v4 hook that bonds LP curators.',
    github: 'https://github.com/Hermit210/CuratorBond',
    demo: 'https://curatorbond.vercel.app/',
  },
  {
    name: 'TimeVault',
    description: 'Token inheritance on Solana.',
    github: 'https://github.com/Hermit210/time-vault-',
  },
  {
    name: 'G-Link',
    description: 'Send gold as a link.',
    github: 'https://github.com/Hermit210/GLinkk',
  },
  {
    name: 'Xandeum pNode Analytics',
    description: 'Live pNode dashboard.',
    github: 'https://github.com/Hermit210/Xandeum',
    demo: 'https://xandeuma.vercel.app/',
  },
]

/** Areas of study. These are learning topics, not audit findings. */
export const researchTopics = ['PDAs', 'Reentrancy', 'Access control', 'Flash loans', 'Invariant testing']

export type TimelineItem = {
  period: string
  title: string
  detail?: string
  href?: string
}

export const experience: TimelineItem[] = [
  {
    period: 'Jun 2026 – Jan 2027',
    title: 'Intern, Bagaria Pte Ltd',
    detail: 'Singapore',
    href: 'https://www.sgpbusiness.com/company/Bagaria-Pte-Ltd',
  },
  { period: '2024 – now', title: 'Independent developer', detail: 'Multi-chain dApps' },
]

export const achievements: TimelineItem[] = [
  { period: '2026', title: 'Solana Foundation India grant', detail: '$5,000, Bridge Radar' },
  { period: '2026', title: 'Solana Turbine', detail: 'Completed' },
  { period: 'Alumni', title: 'Atrium Academy, Uniswap Hooks', href: 'https://x.com/AtriumAcademy' },
  { period: '2025', title: 'Oro grant', detail: '$500, Bridge Radar' },
  { period: '2025', title: 'CoinDCX Maxis', detail: 'Content creator' },
  { period: '2024', title: 'Amazon internship program', detail: 'Selected student' },
  { period: 'Organiser', title: 'MetaMask community events' },
]

export const memberships = ['The Dojo Collective', 'Dev3Pack', 'Women in She-Fi']
