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
    'Saloni Khan is a full-stack dApp and blockchain developer building across multiple chains, with a focus on smart contract security.',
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

export const stack = ['Solidity', 'Rust', 'TypeScript', 'React', 'Node.js']

export type Project = {
  name: string
  description: string
  github: string
  demo?: string
}

export const projects: Project[] = [
  {
    name: 'Bridge Radar',
    description: 'Monitors the health of cross-chain bridges in real time.',
    github: 'https://github.com/Hermit210/Bridge-radar-',
  },
  {
    name: 'CuratorBond',
    description: 'A Uniswap v4 hook for accountable LP managers.',
    github: 'https://github.com/Hermit210/CuratorBond',
    demo: 'https://curatorbond.vercel.app/',
  },
  {
    name: 'TimeVault',
    description: 'A non-custodial inheritance plan for crypto tokens.',
    github: 'https://github.com/Hermit210/time-vault-',
  },
  {
    name: 'G-Link',
    description: 'Send tokenized gold through a shareable link.',
    github: 'https://github.com/Hermit210/GLinkk',
  },
  {
    name: 'Xandeum Analytics',
    description: 'A real-time dashboard for Xandeum nodes.',
    github: 'https://github.com/Hermit210/Xandeum',
    demo: 'https://xandeuma.vercel.app/',
  },
]

/** Areas of study. These are learning topics, not audit findings. */
export const researchTopics = ['reentrancy', 'access control', 'flash loans']

/** A one-sentence entry. `highlight` is the part of `text` shown in bold (and linked, if `href` is set). */
export type TimelineItem = {
  period?: string
  text: string
  highlight: string
  href?: string
}

export const experience: TimelineItem[] = [
  {
    period: 'Jun 2026 – Jan 2027',
    text: 'Intern at Bagaria Pte Ltd in Singapore.',
    highlight: 'Bagaria Pte Ltd',
    href: 'https://www.sgpbusiness.com/company/Bagaria-Pte-Ltd',
  },
  {
    period: '2024 – now',
    text: 'Independent developer building multi-chain dApps.',
    highlight: 'Independent developer',
  },
]

export const achievements: TimelineItem[] = [
  {
    period: '2026',
    text: 'Received a $5,000 Solana Foundation India grant for Bridge Radar.',
    highlight: 'Solana Foundation India grant',
  },
  { period: '2026', text: 'Graduated from Solana Turbine, the core builder program.', highlight: 'Solana Turbine' },
  {
    text: 'Alumni of Atrium Academy’s Uniswap Hooks program.',
    highlight: 'Atrium Academy',
    href: 'https://x.com/AtriumAcademy',
  },
  { period: '2025', text: 'Received a $500 Oro grant for Bridge Radar.', highlight: 'Oro grant' },
  { period: '2025', text: 'Content creator for CoinDCX Maxis.', highlight: 'CoinDCX Maxis' },
  { period: '2024', text: 'Selected for Amazon’s internship program.', highlight: 'Amazon' },
  { text: 'Organised MetaMask community events.', highlight: 'MetaMask' },
  {
    text: 'Member of The Dojo Collective, Dev3Pack and Women in She-Fi.',
    highlight: 'The Dojo Collective, Dev3Pack and Women in She-Fi',
  },
]
