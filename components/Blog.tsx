'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react'

const Blog = () => {
  const blogPosts = [
    {
      title: "Getting Started with Blockchain Development",
      excerpt: "A beginner's guide to understanding blockchain technology and building your first smart contract with Solidity.",
      date: "2024-01-15",
      readTime: "5 min read",
      tags: ["Blockchain", "Solidity", "Web3"],
      slug: "getting-started-blockchain-development",
      featured: true
    },
    {
      title: "Building Responsive UIs with Tailwind CSS",
      excerpt: "Learn how to create beautiful, responsive user interfaces using Tailwind CSS utility classes and best practices.",
      date: "2024-01-10",
      readTime: "4 min read",
      tags: ["CSS", "Tailwind", "UI/UX"],
      slug: "responsive-ui-tailwind-css"
    },
    {
      title: "My Journey Learning Full Stack Development",
      excerpt: "Sharing my experience, challenges, and lessons learned while transitioning from beginner to aspiring full-stack developer.",
      date: "2024-01-05",
      readTime: "6 min read",
      tags: ["Personal", "Learning", "Career"],
      slug: "journey-learning-full-stack"
    }
  ]

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Latest <span className="text-gradient">Blog Posts</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Sharing my learning journey, insights, and technical tutorials
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`card overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer ${
                post.featured ? 'md:col-span-2 lg:col-span-1 ring-2 ring-primary-200 dark:ring-primary-800' : ''
              }`}
            >
              {/* Featured Badge */}
              {post.featured && (
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 bg-primary-600 text-white text-xs font-medium rounded-full">
                    Featured
                  </span>
                </div>
              )}

              {/* Blog Post Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-primary-100 to-purple-100 dark:from-primary-900 dark:to-purple-900 flex items-center justify-center relative">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-200 dark:bg-primary-800 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <Tag size={32} className="text-primary-600 dark:text-primary-400" />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Blog Post Image</p>
                </div>
              </div>

              <div className="p-6">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Meta Info */}
                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                  <div className="flex items-center">
                    <Calendar size={16} className="mr-1" />
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </div>
                  <div className="flex items-center">
                    <Clock size={16} className="mr-1" />
                    {post.readTime}
                  </div>
                </div>

                {/* Read More */}
                <motion.div
                  className="flex items-center text-primary-600 dark:text-primary-400 font-medium group"
                  whileHover={{ x: 5 }}
                >
                  Read More
                  <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform duration-200" />
                </motion.div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All Posts */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            className="btn-secondary inline-flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Posts
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400 italic">
            * Blog section ready for your technical articles and learning insights
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Blog