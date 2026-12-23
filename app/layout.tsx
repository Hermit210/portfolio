import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { site } from '@/lib/content'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

const title = `${site.name} — ${site.role}`

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  keywords: [
    'Saloni Khan',
    'Web3 security',
    'smart contract security',
    'Full-stack developer',
    'dApp developer',
    'multi-chain developer',
    'Ethereum developer',
    'EVM developer',
    'Solana developer',
    'Anchor',
    'Rust',
    'Solidity',
    'Uniswap v4 hooks',
    'blockchain developer',
  ],
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title,
    description: site.description,
    creator: '@Saloniii0987',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#f5f7fb',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} text-[17px]`}>{children}</body>
    </html>
  )
}
