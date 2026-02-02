'use client'

import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'

const About = () => {
  const interests = [
    "Solana Blockchain",
    "Smart Contracts",
    "Web3 Development",
    "DeFi Applications"
  ]

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-tech-900 dark:text-white mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-xl text-tech-600 dark:text-tech-300 max-w-3xl mx-auto">
            Blockchain developer working on Solana ecosystem
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {/* Main Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-tech-700 dark:text-tech-300 leading-relaxed">
              I work on blockchain development, focusing on the Solana ecosystem. 
              I build decentralized applications and smart contracts.
            </p>
          </motion.div>
        </div>

        {/* Technical Focus */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="card p-8 mt-16 max-w-2xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-tech-900 dark:text-white mb-6 text-center">
            Technical <span className="text-gradient">Focus</span>
          </h3>
          <ul className="space-y-3">
            {interests.map((interest, index) => (
              <motion.li
                key={interest}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center text-tech-700 dark:text-tech-300 text-lg"
              >
                <div className="w-2 h-2 bg-tech-600 rounded-full mr-3"></div>
                {interest}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}

export default About