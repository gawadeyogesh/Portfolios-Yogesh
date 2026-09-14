'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { CheckCircle } from 'lucide-react'

const About = () => {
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
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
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
              About Professional
            </motion.h1>
            <div className="w-32 h-1 bg-gradient-to-r from-primary-500 via-blue-500 to-cyan-500 mx-auto rounded-full" />
            <p className="text-slate-500 mt-4">Passionate Innovator • Published Patent Author • Excellence Seeker</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* About Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-lg text-slate-600 leading-relaxed">
                I'm an <span className="text-primary-600 font-semibold">AI/ML & R&D Professional</span> with expertise in Software and Full Stack Development, currently working as <span className="text-primary-600 font-semibold">Technical Support Executive at Ajinkya Chemtech Private Limited</span>, delivering innovative technology solutions.
              </p>

              <p className="text-lg text-slate-600 leading-relaxed">
                My core competencies span <span className="text-primary-600 font-semibold">Computer Vision, Machine Learning, and Patent & Technology Innovation</span>. I design and implement intelligent AI/ML systems using deep learning frameworks, develop full-stack applications with Next.js, and leverage languages like Java, Python, and SQL for scalable backend solutions.
              </p>

              <p className="text-lg text-slate-600 leading-relaxed">
                As a <span className="text-primary-600 font-semibold">published patent author</span> (Indian Utility Patent - Application No. 202621072786) and <span className="text-primary-600 font-semibold">NPTEL Java Gold Medalist</span> (Top 2%), I combine academic excellence with practical innovation to solve real-world problems through cutting-edge technology.
              </p>

              {/* Key Points */}
              <div className="space-y-3 pt-4">
                {[
                  'AI/ML & Computer Vision Model Development',
                  'Patent & Technology Innovation',
                  'Full Stack Development (Java • Python • SQL • Next.js)',
                  'Published Indian Utility Patent',
                ].map((point) => (
                  <motion.div
                    key={point}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3 text-slate-600"
                  >
                    <CheckCircle size={20} className="text-primary-600 flex-shrink-0" />
                    <span>{point}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Highlight Boxes */}
            <motion.div variants={itemVariants} className="space-y-4">
              {[
                {
                  title: 'Education',
                  desc: 'B.Tech CSE (CGPA: 9.13)\nTKIT Waranagar',
                },
                {
                  title: 'Current Role',
                  desc: 'Tech Support Executive\nAjinkya Chemtech Pvt Ltd',
                },
                {
                  title: 'Expertise',
                  desc: 'AI/ML, Cybersecurity\nCloud & Backend',
                },
                {
                  title: 'Skills',
                  desc: 'Java, Python, Cloud\nNetworking, Security',
                },
              ].map((box) => (
                <motion.div
                  key={box.title}
                  whileHover={{ y: -5, boxShadow: '0 0 30px rgba(14, 165, 233, 0.2)' }}
                  className="bg-gradient-to-r from-primary-500/10 to-blue-500/10 border border-primary-500/30 rounded-lg p-4 hover:border-primary-500/60 transition-all"
                >
                  <h3 className="text-lg font-semibold text-primary-600 mb-2">{box.title}</h3>
                  <p className="text-slate-500 text-sm whitespace-pre-line">{box.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
