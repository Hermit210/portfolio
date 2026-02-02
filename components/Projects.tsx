'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Globe, Database } from 'lucide-react'
import Image from 'next/image'

// Image imports
const lawgicImage = '/projects/project-lawgic.jpg'
const pharovestImage = '/projects/pharovest-mockup.jpg'

const Projects = () => {
  const projects = [
    {
      title: "Xandeum pNode Analytics Dashboard",
      description: "A real-time analytics platform for monitoring Xandeum pNodes on DevNet. Built using official pNode RPC (pRPC) calls to provide transparent visibility into node activity, versions, and network health. Displays 100+ nodes with auto-refresh, search & filter capabilities, and interactive analytics.",
      logo: "X",
      logoColor: "bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800",
      logoBg: "bg-purple-600 dark:bg-purple-500",
      logoText: "text-white",
      titleColor: "text-purple-800 dark:text-purple-300",
      categoryColor: "text-purple-600 dark:text-purple-400",
      technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "xandeum-prpc", "Recharts"],
      liveDemo: "https://xandeuma.vercel.app/",
      github: "https://github.com/Hermit210/Xandeum",
      pitchDeck: "https://click-here-pd6wobm.gamma.site/",
      category: "Blockchain Analytics",
      icon: Database,
      features: [
        "Real-time pNode monitoring",
        "Network statistics & analytics",
        "Version distribution tracking",
        "Interactive node details",
        "Auto-refresh every 30 seconds"
      ]
    },
    {
      title: "Pharovest GArcade",
      description: "An innovative gaming and investment platform that combines entertainment with financial opportunities. Features include real-time portfolio tracking, interactive gaming elements, investment analytics, and social trading features. Built for modern investors who want to gamify their investment experience.",
      logo: "P",
      logoColor: "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800",
      logoBg: "bg-green-600 dark:bg-green-500",
      logoText: "text-white",
      titleColor: "text-green-800 dark:text-green-300",
      categoryColor: "text-green-600 dark:text-green-400",
      technologies: ["React", "Next.js", "Node.js", "MongoDB", "Socket.io", "Chart.js", "Financial APIs"],
      liveDemo: "https://pharovest.garcade.in",
      github: "https://github.com/Hermit210/pharovest-garcade",
      category: "FinTech Gaming",
      icon: Database,
      features: [
        "Real-time Portfolio Tracking",
        "Interactive Gaming Elements",
        "Investment Analytics",
        "Social Trading Features",
        "Financial Data Visualization"
      ]
    }
  ]

  return (
    <section id="projects" className="w-full">
      <div className="w-full">
        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-900 rounded-xl sm:rounded-2xl overflow-hidden shadow-xl border border-gray-800 hover:border-gray-700 transition-all"
            >
              <div className="flex flex-col">
                {/* Project Header */}
                <div className={`p-6 sm:p-8 border-b border-gray-800 ${project.logoColor}`}>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0 ${project.logoBg}`}>
                      <span className={`text-2xl sm:text-3xl font-bold ${project.logoText}`}>
                        {project.logo}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className={`text-xl sm:text-2xl md:text-3xl font-bold mb-2 ${project.titleColor} break-words`}>
                        {project.title}
                      </h3>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${project.categoryColor} bg-opacity-20`}>
                        {project.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6 sm:p-8">
                  <p className="text-gray-300 mb-6 leading-relaxed text-sm sm:text-base">
                    {project.description}
                  </p>

                  {/* Key Features */}
                  {project.features && (
                    <div className="mb-6">
                      <h4 className="text-sm sm:text-base font-semibold text-white mb-3">Key Features:</h4>
                      <ul className="grid grid-cols-1 gap-2">
                        {project.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start text-xs sm:text-sm text-gray-300">
                            <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2 mt-1.5 flex-shrink-0"></div>
                            <span className="break-words">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 sm:px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-xs sm:text-sm border border-gray-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project Links */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    {project.liveDemo && (
                      <motion.a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg inline-flex items-center justify-center gap-2 transition-all text-sm sm:text-base font-medium"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <ExternalLink size={16} className="sm:w-5 sm:h-5" />
                        <span>Live Demo</span>
                      </motion.a>
                    )}

                    {project.github && (
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg inline-flex items-center justify-center gap-2 transition-all border border-gray-700 text-sm sm:text-base font-medium"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Github size={16} className="sm:w-5 sm:h-5" />
                        <span>View Code</span>
                      </motion.a>
                    )}

                    {project.pitchDeck && (
                      <motion.a
                        href={project.pitchDeck}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg inline-flex items-center justify-center gap-2 transition-all border border-gray-700 text-sm sm:text-base font-medium"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <ExternalLink size={16} className="sm:w-5 sm:h-5" />
                        <span>Pitch Deck</span>
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12 sm:mt-16"
        >
          <p className="text-base sm:text-lg text-gray-300 mb-6 px-4">
            Want to see more of my work?
          </p>
          <motion.a
            href="https://github.com/Hermit210"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all text-sm sm:text-base font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github size={18} className="sm:w-5 sm:h-5" />
            <span>View All Projects on GitHub</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
