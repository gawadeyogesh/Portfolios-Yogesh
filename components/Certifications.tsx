'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Trophy, BookOpen, Cloud, Target } from 'lucide-react'

const Certifications = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const certifications = [
    {
      icon: Trophy,
      title: 'NPTEL Java Gold Medalist',
      issuer: '2025',
      description: 'Top 2% of 16,000+ participants in NPTEL Java course',
      gradientFrom: '#eab308',
      gradientTo: '#f97316',
    },
    {
      icon: BookOpen,
      title: 'Introduction to Machine Learning',
      issuer: 'IIT Madras | 2025',
      description: 'NPTEL certification in ML fundamentals and algorithms',
      gradientFrom: '#a855f7',
      gradientTo: '#ec4899',
    },
    {
      icon: Cloud,
      title: 'Oracle Cloud Infrastructure Foundations',
      issuer: 'AI Foundations Associate | 2025',
      description: 'Professional certification in Oracle Cloud Infrastructure',
      gradientFrom: '#ef4444',
      gradientTo: '#f43f5e',
    },
    {
      icon: Cloud,
      title: 'Oracle Cloud Generative AI',
      issuer: 'AI Professional | 2025',
      description: 'Advanced certification in Generative AI technologies',
      gradientFrom: '#3b82f6',
      gradientTo: '#06b6d4',
    },
    {
      icon: Target,
      title: 'Smart India Hackathon 2024',
      issuer: 'Participant | 2024',
      description: 'National-level hackathon participation and problem-solving',
      gradientFrom: '#22c55e',
      gradientTo: '#10b981',
    },
    {
      icon: Trophy,
      title: 'Academic Rank Holder',
      issuer: '2026',
      description: 'Best Outgoing Student - Computer Science & Engineering',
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
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-dark-surface/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <motion.h2
              className="text-5xl md:text-6xl font-bold text-gradient mb-4"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Excellence Recognized
            </motion.h2>
            <div className="w-32 h-1 bg-gradient-to-r from-primary-500 via-blue-500 to-cyan-500 mx-auto rounded-full" />
            <p className="text-gray-400 mt-4">Top Performer • Certified Expert • Award Winner</p>
          </motion.div>

          {/* Certifications Grid */}
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {certifications.map((cert) => {
              const Icon = cert.icon
              return (
                <motion.div
                  key={cert.title}
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  className="group relative bg-dark-surface border border-dark-border rounded-xl p-6 hover:border-primary-500/50 transition-all overflow-hidden"
                >
                  {/* Gradient top border */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1"
                    style={{
                      background: `linear-gradient(to right, ${cert.gradientFrom}, ${cert.gradientTo})`
                    }}
                  />

                  {/* Icon background */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="inline-flex items-center justify-center p-3 rounded-lg mb-4"
                    style={{
                      background: `linear-gradient(135deg, ${cert.gradientFrom}, ${cert.gradientTo})`
                    }}
                  >
                    <Icon size={24} className="text-white" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-2">{cert.title}</h3>
                  <p
                    className="text-sm font-semibold bg-clip-text text-transparent mb-3"
                    style={{
                      background: `linear-gradient(to right, ${cert.gradientFrom}, ${cert.gradientTo})`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}
                  >
                    {cert.issuer}
                  </p>
                  <p className="text-gray-400 text-sm">{cert.description}</p>

                  {/* Hover effect */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 pointer-events-none rounded-xl"
                    style={{
                      background: `linear-gradient(135deg, ${cert.gradientFrom}, ${cert.gradientTo})`,
                      opacity: 0.05
                    }}
                  />
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Certifications
