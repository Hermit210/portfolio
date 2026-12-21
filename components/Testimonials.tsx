'use client'

import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      name: "Professor [Name]",
      role: "Computer Science Department",
      company: "Veer Narmad South Gujarat University",
      content: "An exceptional student with a strong grasp of programming concepts and a passion for learning new technologies. Shows great potential in full-stack development.",
      rating: 5,
      image: "/testimonial-professor.jpg"
    },
    {
      name: "[Client Name]",
      role: "Business Owner",
      company: "Local Business",
      content: "Delivered a fantastic website that exceeded our expectations. Professional communication, timely delivery, and excellent technical skills. Highly recommended!",
      rating: 5,
      image: "/testimonial-client.jpg"
    },
    {
      name: "[Peer Name]",
      role: "Fellow Developer",
      company: "Coding Community",
      content: "Great collaborator with strong problem-solving skills. Always willing to help others and share knowledge. Looking forward to working together on future projects.",
      rating: 5,
      image: "/testimonial-peer.jpg"
    }
  ]

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            What Others <span className="text-gradient">Say</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Feedback from professors, clients, and peers
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="card p-6 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 text-primary-200 dark:text-primary-800">
                <Quote size={32} />
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-yellow-400 fill-current"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                  {testimonial.name.charAt(1) || 'A'}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {testimonial.role}
                  </p>
                  <p className="text-sm text-primary-600 dark:text-primary-400">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note for customization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400 italic">
            * Replace with actual testimonials from professors, clients, or peers
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials