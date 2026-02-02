import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://yourportfolio.com'),
  title: 'Saloni Khan - Full Stack & Blockchain Developer',
  description: 'Aspiring Full Stack & Blockchain Developer. Passionate about building innovative web applications and exploring emerging technologies.',
  keywords: 'Full Stack Developer, Blockchain, Web3, React, Next.js, Portfolio, Saloni Khan',
  authors: [{ name: 'Saloni Khan' }],
  openGraph: {
    title: 'Saloni Khan - Full Stack & Blockchain Developer',
    description: 'Aspiring Full Stack & Blockchain Developer passionate about building innovative web applications.',
    url: 'https://yourportfolio.com',
    siteName: 'Saloni Khan Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Saloni Khan Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Saloni Khan - Full Stack & Blockchain Developer',
    description: 'Aspiring Full Stack & Blockchain Developer passionate about building innovative web applications.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}