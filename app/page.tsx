'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react'
import Projects from '@/components/Projects'

export default function Home() {
  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      href: 'https://github.com/Hermit210',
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

  const skills = ["Solana", "Rust", "Anchor", "Web3.js", "JavaScript", "TypeScript", "React"]

  return (
    <main className="min-h-screen bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6">
            Saloni Khan
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-8 sm:mb-10 px-4">
            Blockchain Developer
          </p>
          
          {/* Social Links */}
          <div className="flex justify-center gap-3 sm:gap-4 mb-10 sm:mb-12">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 sm:p-4 rounded-full bg-gray-900 shadow-lg hover:shadow-xl text-gray-300 hover:text-white transition-all hover:scale-110"
                aria-label={link.name}
              >
                <link.icon size={20} className="sm:w-6 sm:h-6" />
              </a>
            ))}
          </div>

          {/* About */}
          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-16 px-4 leading-relaxed">
            I work on blockchain development, focusing on the Solana ecosystem. 
            I build decentralized applications and smart contracts.
          </p>

          {/* Skills */}
          <div className="mb-12 sm:mb-16 lg:mb-20">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6 sm:mb-8">Skills</h2>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 px-4">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 bg-gray-900 text-gray-200 rounded-full shadow-md text-sm sm:text-base hover:bg-gray-800 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 sm:mb-16 lg:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8 sm:mb-12 text-center">Projects</h2>
          <Projects />
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 sm:mt-20 text-center text-gray-400 text-sm sm:text-base px-4"
        >
          <p>© 2024 Saloni Khan. Built with Next.js</p>
        </motion.footer>
      </div>
    </main>
  )
}