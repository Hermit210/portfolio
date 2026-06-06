'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Twitter, ExternalLink, ArrowRight } from 'lucide-react'
import Projects from '@/components/Projects'
import Navbar from '@/components/Navbar'

export default function Home() {
  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      href: 'https://github.com/Hermit210',
    },
    {
      name: 'X',
      icon: Twitter,
      href: 'https://x.com/Saloniii0987',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/salonikhan',
    },
    {
      name: 'Email',
      icon: Mail,
      href: 'mailto:saloni564321@gmail.com',
    }
  ]

  const highlights = [
    { num: "01", title: "Solana Foundation Grant — 2026", desc: "Selected for Solana Foundation India grant — $5,000, 12-week build for Bridge Radar." },
    { num: "02", title: "Oro Grant — 2025", desc: "Received Oro Grant of $500 for Bridge Radar." },
    { num: "03", title: "Solana Turbine Builder — 2026", desc: "Completed Solana Turbine, the intensive core builder program by Solana Foundation." },
    { num: "04", title: "Amazon Internship Student — 2024", desc: "Selected as a student for Amazon's internship program — one of limited spots for builders in India." },
    { num: "05", title: "CoinDCX Maxis Creator — 2025", desc: "Content creator for CoinDCX Maxis — building Web3 literacy for Indian crypto audiences." },
    { num: "06", title: "Community Builder & Event Organiser", desc: "Organised MetaMask events and active in The Dojo Collective builder community." },
    { num: "07", title: "Member of Dev3Pack", desc: "Active member of Dev3Pack — a curated collective of Web3 builders and developers." },
    { num: "08", title: "Women in She-Fi", desc: "Member of Women in She-Fi — a community empowering women in decentralized finance." },
  ]


  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Background gradient effects */}
      <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-black to-black pointer-events-none" />
      <div className="fixed top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        {/* Navbar */}
        <Navbar />

        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              {/* Name */}
              <motion.h1 
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-300 to-gray-500"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                Saloni Khan
              </motion.h1>

              {/* Title */}
              <motion.p 
                className="text-xl sm:text-2xl md:text-3xl text-gray-400 mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Web3 & Blockchain Developer
              </motion.p>

              {/* Social Links */}
              <motion.div 
                className="flex justify-center gap-4 mb-12 flex-wrap"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                {socialLinks.map((link, idx) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 sm:p-4 rounded-full bg-gray-900/50 backdrop-blur-sm hover:bg-gray-800 border border-gray-800 hover:border-gray-600 text-gray-400 hover:text-white transition-all"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    aria-label={link.name}
                  >
                    <link.icon size={20} />
                  </motion.a>
                ))}
              </motion.div>

              {/* Tagline */}
              <motion.p 
                className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-12 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Shipping projects into existence.
              </motion.p>

              {/* CTA Button */}
              <motion.a
                href="#highlights"
                className="inline-flex items-center gap-2 px-8 py-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg transition-all font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Explore My Work <ArrowRight size={18} />
              </motion.a>
            </motion.div>
          </div>
        </section>

        {/* Highlights Section */}
        <section id="highlights" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-900">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Highlights</h2>
              <p className="text-gray-400 text-lg">Recognition and achievements</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {highlights.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  viewport={{ once: true }}
                  className="p-5 sm:p-6 bg-gradient-to-br from-gray-900/50 to-gray-900/30 backdrop-blur-sm rounded-xl border border-gray-800 hover:border-gray-700 hover:shadow-lg hover:shadow-cyan-500/10 transition-all"
                >
                  <div className="text-cyan-400 font-bold text-sm mb-2">{item.num}</div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-900">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
              <p className="text-gray-400 text-lg">Things I've built</p>
            </motion.div>

            <Projects />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-900">
          <div className="container mx-auto max-w-2xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">Let's Build Something</h2>
              <p className="text-gray-400 text-lg mb-8">Interested in collaborating or have a project in mind?</p>
              <motion.a
                href="mailto:saloni564321@gmail.com"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-lg transition-all font-medium text-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get In Touch <ExternalLink size={18} />
              </motion.a>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-900 text-center text-gray-500">
          <p>© 2026 Saloni Khan. All rights reserved.</p>
        </footer>
      </div>
    </main>
  )
}