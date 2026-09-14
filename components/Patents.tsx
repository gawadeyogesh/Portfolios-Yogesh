'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award } from 'lucide-react'

const Patents = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="patents" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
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
              Published Innovation
            </motion.h1>
            <div className="w-32 h-1 bg-gradient-to-r from-primary-500 via-blue-500 to-cyan-500 mx-auto rounded-full" />
            <p className="text-slate-500 mt-4">Indian Utility Patent • Recognized Innovation • Tech Research</p>
          </motion.div>

          {/* Patent Card */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -10 }}
            className="relative bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-2 border-green-500/30 rounded-xl p-8 hover:border-green-500/60 transition-all overflow-hidden"
          >
            {/* Animated border effect */}
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 pointer-events-none"
            />

            <div className="relative z-10">
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="p-3 bg-green-500/20 rounded-lg"
                >
                  <Award size={32} className="text-green-600" />
                </motion.div>
                <div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-2">
                    Published Indian Utility Patent
                  </h3>
                  <p className="text-green-600 font-semibold">June 2026</p>
                </div>
              </div>

              {/* Title */}
              <div className="mb-6">
                <p className="text-lg text-slate-600 leading-relaxed">
                  <strong>Title:</strong> Road Sign Recognition System Using CNN and Reinforcement Learning
                  Guided GAN-Based Reconstruction for Damaged Road Signs
                </p>
              </div>

              {/* Description */}
              <div className="mb-8">
                <p className="text-slate-500 leading-relaxed">
                  Developed an AI-based framework using CNN for traffic sign classification and Reinforcement
                  Learning Guided GAN (RL-GAN) for reconstructing damaged or partially visible road signs. This
                  innovative approach combines deep learning with reinforcement learning to achieve robust sign
                  recognition even under challenging conditions.
                </p>
              </div>

              {/* Patent Info Grid */}
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {[
                  { label: 'Application No:', value: '202621072786' },
                  { label: 'Publication Date:', value: '26 June 2026' },
                  { label: 'Role:', value: 'Team Leader' },
                  { label: 'Status:', value: '✓ Published' },
                ].map((info) => (
                  <motion.div
                    key={info.label}
                    whileHover={{ x: 5 }}
                    className="bg-dark-surface border border-dark-border rounded-lg p-4"
                  >
                    <p className="text-slate-500 text-sm mb-1">{info.label}</p>
                    <p className="text-primary-600 font-semibold">{info.value}</p>
                  </motion.div>
                ))}
              </div>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-slate-900 mb-3">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {['Python', 'TensorFlow', 'Keras', 'OpenCV', 'CNN', 'GAN', 'Reinforcement Learning', 'NumPy', 'Pandas'].map(
                    (tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-full text-sm text-green-700"
                      >
                        {tech}
                      </motion.span>
                    )
                  )}
                </div>
              </div>

              {/* Responsibilities */}
              <div>
                <h4 className="text-lg font-semibold text-slate-900 mb-3">Key Responsibilities</h4>
                <ul className="space-y-2">
                  {[
                    'Project coordination and team leadership',
                    'Technical documentation and research paper preparation',
                    'Patent drafting and filing',
                    'Deep learning model development and optimization',
                  ].map((resp) => (
                    <li key={resp} className="flex items-center gap-3 text-slate-500">
                      <motion.div
                        whileHover={{ scale: 1.2 }}
                        className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0"
                      />
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Patents
