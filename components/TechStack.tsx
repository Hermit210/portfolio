'use client'

import { motion } from 'framer-motion'

const TechStack = () => {
  const technologies = [
    { name: 'React', logo: '⚛️', color: 'text-blue-500' },
    { name: 'Next.js', logo: '▲', color: 'text-gray-900 dark:text-white' },
    { name: 'TypeScript', logo: 'TS', color: 'text-blue-600' },
    { name: 'Node.js', logo: '🟢', color: 'text-green-500' },
    { name: 'Python', logo: '🐍', color: 'text-yellow-500' },
    { name: 'MongoDB', logo: '🍃', color: 'text-green-600' },
    { name: 'Solidity', logo: '◆', color: 'text-purple-600' },
    { name: 'Tailwind', logo: '💨', color: 'text-cyan-500' },
  ]

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Technologies I <span className="text-gradient">Love</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            The tools and technologies I use to bring ideas to life
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center items-center gap-8">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="flex flex-col items-center p-4 bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
            >
              <div className={`text-4xl mb-2 ${tech.color} group-hover:scale-110 transition-transform duration-300`}>
                {tech.logo}
              </div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Floating Animation */}
        <div className="relative mt-16 h-32 overflow-hidden">
          <motion.div
            className="absolute inset-0 flex items-center justify-center space-x-8"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            {technologies.concat(technologies).map((tech, index) => (
              <div
                key={`floating-${index}`}
                className={`text-6xl opacity-10 ${tech.color}`}
              >
                {tech.logo}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default TechStack