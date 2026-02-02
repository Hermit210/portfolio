'use client'

import { motion } from 'framer-motion'
import { Code, Coffee, Users, Award } from 'lucide-react'
import AnimatedCounter from './AnimatedCounter'

const Stats = () => {
  const stats = [
    {
      icon: Code,
      value: 15,
      suffix: '+',
      label: 'Projects Completed',
      description: 'Personal and academic projects'
    },
    {
      icon: Coffee,
      value: 500,
      suffix: '+',
      label: 'Hours of Coding',
      description: 'Dedicated learning time'
    },
    {
      icon: Users,
      value: 3,
      suffix: '+',
      label: 'Happy Clients',
      description: 'Freelance projects delivered'
    },
    {
      icon: Award,
      value: 85,
      suffix: '%',
      label: 'Academic Score',
      description: 'Current CGPA performance'
    }
  ]

  return (
    <section className="py-16 bg-gradient-to-r from-primary-600 to-purple-600 text-white">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My Journey in Numbers
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Tracking progress and celebrating milestones
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                <stat.icon size={32} />
              </div>
              
              <div className="mb-2">
                <AnimatedCounter 
                  end={stat.value} 
                  suffix={stat.suffix}
                  duration={2.5}
                />
              </div>
              
              <h3 className="text-lg font-semibold mb-1">{stat.label}</h3>
              <p className="text-blue-100 text-sm">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats