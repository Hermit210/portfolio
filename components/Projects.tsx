'use client'

import { motion } from 'framer-motion'
import { Github } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: "Bridge Radar",
      category: "Solana Infrastructure",
      description: "Real-time health monitoring for 7 Solana bridges with anomaly detection.",
      logo: "BR",
      logoBg: "bg-cyan-600",
      github: "https://github.com/Hermit210/Bridge-radar-",
    },
    {
      title: "Timevault",
      category: "Solana / DeFi",
      description: "Automated inheritance plan for Solana tokens with time-locked vaults.",
      logo: "TV",
      logoBg: "bg-blue-600",
      github: "https://github.com/Hermit210/Timevault-",
    },
    {
      title: "GLinkk",
      category: "Web3 Tools",
      description: "Send gold as easily as sending a link. Tiplink for gold + Wedding registries powered.",
      logo: "GL",
      logoBg: "bg-teal-600",
      github: "https://github.com/Hermit210/GLinkk",
    }
  ]

  return (
    <section id="projects" className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
            className="bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-gray-800 hover:border-gray-700 hover:shadow-xl transition-all group"
          >
            {/* Square Container */}
            <div className="aspect-square flex flex-col p-5 sm:p-6 justify-between">
              {/* Top Section */}
              <div>
                <div className={`w-12 h-12 sm:w-14 sm:h-14 ${project.logoBg} rounded-lg flex items-center justify-center mb-4`}>
                  <span className="text-white font-bold text-lg sm:text-xl">{project.logo}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-1 break-words">{project.title}</h3>
                <span className="inline-block px-2.5 py-1 rounded-full text-xs font-medium text-gray-300 bg-gray-800 mb-3">
                  {project.category}
                </span>
              </div>

              {/* Middle Description */}
              <p className="text-xs sm:text-sm text-gray-400 line-clamp-3 mb-4">{project.description}</p>

              {/* Bottom Button */}
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-3 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg inline-flex items-center justify-center gap-1.5 transition-all text-xs sm:text-sm font-medium"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Github size={14} className="sm:w-4 sm:h-4" />
                <span>View Code</span>
              </motion.a>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: true }}
        className="text-center mt-12 sm:mt-16"
      >
        <p className="text-base sm:text-lg text-gray-400 mb-6 px-4">
          Want to see more of my work?
        </p>
        <motion.a
          href="https://github.com/Hermit210"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg transition-all text-sm sm:text-base font-medium"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Github size={18} />
          <span>View All Projects on GitHub</span>
        </motion.a>
      </motion.div>
    </section>
  )
}

export default Projects
