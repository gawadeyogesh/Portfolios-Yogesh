'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github } from 'lucide-react'

const Projects = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const projects = [
    {
      title: 'Equifiz',
      badge: 'Live Product',
      description: 'Intelligent Investment & Market Analysis Platform. Built scalable backend APIs for portfolio management, holdings, trades, alerts, and real-time market analysis.',
      tech: ['Node.js', 'Next.js', 'PostgreSQL', 'MongoDB', 'RabbitMQ', 'Redis', 'WebSocket', 'Docker'],
      link: 'https://test.equifiz.com',
      gradientFrom: '#3b82f6',
      gradientTo: '#06b6d4',
    },
    {
      title: 'Road Sign Recognition System',
      badge: 'Final Year Project',
      description: 'AI-powered traffic sign recognition system using CNN and RL-GAN for damaged sign reconstruction. Published Indian Utility Patent (Application No. 202621072786).',
      tech: ['Python', 'TensorFlow', 'CNN', 'GAN', 'OpenCV', 'Keras'],
      link: '/patents',
      gradientFrom: '#a855f7',
      gradientTo: '#ec4899',
    },
    {
      title: 'FinTech Modules',
      badge: 'Production Code',
      description: 'Developed multiple microservices including portfolio management, holdings tracking, trade execution, alerts system, and market analysis modules.',
      tech: ['REST APIs', 'Prisma', 'PostgreSQL', 'Microservices', 'Real-time'],
      gradientFrom: '#22c55e',
      gradientTo: '#10b981',
    },
    {
      title: 'Automation Systems',
      badge: 'Production',
      description: 'Built Telegram bots, OCR automation workflows, and news automation systems for real-time data processing and notifications.',
      tech: ['Node.js', 'Telegram API', 'OCR', 'Automation', 'RabbitMQ'],
      gradientFrom: '#eab308',
      gradientTo: '#f97316',
    },
    {
      title: 'Valayantra',
      badge: 'FinTech Product',
      description: 'Comprehensive FinTech platform with advanced portfolio analytics and investment management features.',
      tech: ['Next.js', 'React', 'Backend APIs', 'Database Design'],
      gradientFrom: '#ef4444',
      gradientTo: '#f43f5e',
    },
    {
      title: 'Data Structures & Algorithms',
      badge: 'Practice',
      description: 'Strong foundation in DSA with regular problem-solving on LeetCode and GeeksforGeeks. Solid understanding of complexity analysis and optimization.',
      tech: ['Java', 'Python', 'C++', 'Algorithms', 'LeetCode'],
      gradientFrom: '#6366f1',
      gradientTo: '#3b82f6',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <motion.h1
              className="text-5xl md:text-6xl font-bold text-gradient mb-4"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Showcase of Innovation
            </motion.h1>
            <div className="w-32 h-1 bg-gradient-to-r from-primary-500 via-blue-500 to-cyan-500 mx-auto rounded-full" />
            <p className="text-slate-500 mt-4">Real-World Solutions • Production-Ready Code • Proven Impact</p>
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {projects.map((project) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group relative bg-dark-surface border border-dark-border rounded-xl overflow-hidden"
              >
                {/* Gradient top border */}
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{
                    background: `linear-gradient(to right, ${project.gradientFrom}, ${project.gradientTo})`
                  }}
                />

                {/* Header with gradient */}
                <div
                  className="p-6 text-white"
                  style={{
                    background: `linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})`
                  }}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                      <span className="text-xs px-2 py-1 bg-white/20 rounded-full">
                        {project.badge}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-slate-500 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2 py-1 bg-dark-bg border border-dark-border rounded text-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Link */}
                  {project.link && (
                    <motion.a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 transition-colors"
                    >
                      <ExternalLink size={16} />
                      <span className="text-sm">View Project</span>
                    </motion.a>
                  )}
                </div>

                {/* Hover glow effect */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 pointer-events-none rounded-xl"
                  style={{
                    background: `linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})`,
                    opacity: 0.1
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
