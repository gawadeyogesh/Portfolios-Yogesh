'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Briefcase, GraduationCap } from 'lucide-react'

const Experience = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const experiences = [
    {
      icon: Briefcase,
      date: 'Current',
      title: 'Technical Support Executive & AI/ML Engineer',
      company: 'Ajinkya Chemtech Private Limited',
      description: [
        'Developing AI/ML solutions and intelligent automation systems for enterprise clients',
        'Implementing cybersecurity frameworks and network security protocols',
        'Designing cloud-based architectures using AWS, Azure, and Google Cloud',
        'Creating backend APIs and microservices using Python, Java, and Node.js',
        'Providing technical leadership and support for cutting-edge technology implementations',
      ],
    },
    {
      icon: Briefcase,
      date: 'January 2026 - Recent',
      title: 'Backend Developer',
      company: 'Ramscript Private Limited',
      description: [
        'Developed REST APIs and automation workflows using Node.js, Next.js, Prisma ORM, PostgreSQL, and MongoDB',
        'Built FinTech modules including portfolio, holdings, trades, alerts, and market analysis',
        'Implemented real-time updates using RabbitMQ, Redis, WebSocket, and Docker',
        'Worked on live products: Equifiz, Valayantra, Telegram Bot, OCR Automation',
        'Integrated Clerk authentication for secure user-based financial data handling',
      ],
    },
    {
      icon: GraduationCap,
      date: '2022 - 2026',
      title: 'B.Tech in Computer Science & Engineering',
      company: 'Tatyasaheb Kore Institute of Engineering and Technology',
      description: [
        'CGPA: 9.13 - Final Year Student',
        'Led final-year project team for Road Sign Recognition System using CNN and RL-GAN',
        'Published Indian Utility Patent (Application No. 202621072786)',
        'NPTEL Java Gold Medalist - Top 2% of 16,000+ participants',
        'Completed NPTEL - Introduction to Machine Learning course (IIT Madras)',
      ],
    },
  ]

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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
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
              Professional Journey
            </motion.h1>
            <div className="w-32 h-1 bg-gradient-to-r from-primary-500 via-blue-500 to-cyan-500 mx-auto rounded-full" />
            <p className="text-slate-500 mt-4">From Innovation to Implementation • Tech-Driven Solutions</p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <motion.div
              initial={{ height: 0 }}
              animate={inView ? { height: '100%' } : { height: 0 }}
              transition={{ duration: 1 }}
              className="absolute left-0 md:left-1/2 w-1 h-full bg-gradient-to-b from-primary-500 to-blue-500 md:transform md:-translate-x-1/2"
            />

            {/* Timeline items */}
            <div className="space-y-12">
              {experiences.map((exp, index) => {
                const Icon = exp.icon
                return (
                  <motion.div
                    key={exp.title}
                    variants={itemVariants}
                    className={`relative grid md:grid-cols-2 gap-6 ${
                      index % 2 === 0 ? 'md:text-right' : 'md:text-left'
                    }`}
                  >
                    {/* Timeline dot */}
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="absolute left-0 md:left-1/2 w-8 h-8 bg-dark-bg border-4 border-primary-500 rounded-full top-0 flex items-center justify-center md:transform md:-translate-x-1/2 -translate-x-1/2"
                    >
                      <Icon size={16} className="text-primary-600" />
                    </motion.div>

                    {/* Content */}
                    <motion.div
                      whileHover={{ y: -5 }}
                      className={`bg-gradient-to-br from-dark-surface to-dark-bg border border-dark-border rounded-lg p-6 hover:border-primary-500/50 transition-all ${
                        index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8 md:col-start-2'
                      }`}
                    >
                      <div className="text-primary-600 font-semibold mb-2">{exp.date}</div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-1">{exp.title}</h3>
                      <p className="text-blue-600 mb-4">{exp.company}</p>

                      <ul className="space-y-2">
                        {exp.description.map((item) => (
                          <li key={item} className="text-slate-500 text-sm">
                            • {item}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
