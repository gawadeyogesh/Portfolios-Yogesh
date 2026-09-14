'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const Skills = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const skillCategories = [
    {
      title: 'AI/ML & Computer Vision',
      skills: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'CNN', 'NLP', 'Neural Networks', 'OpenCV', 'Machine Learning', 'Deep Learning', 'Computer Vision'],
      gradientFrom: '#6366f1',
      gradientTo: '#3b82f6',
    },
    {
      title: 'Core Languages',
      skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'C++', 'C', 'HTML/CSS'],
      gradientFrom: '#ef4444',
      gradientTo: '#f43f5e',
    },
    {
      title: 'Full Stack Development',
      skills: ['Next.js', 'React.js', 'Node.js', 'Express.js', 'Spring Boot', 'REST APIs', 'Microservices', 'Full Stack'],
      gradientFrom: '#3b82f6',
      gradientTo: '#06b6d4',
    },
    {
      title: 'Databases & SQL',
      skills: ['SQL', 'PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Elasticsearch', 'Database Design', 'Data Warehousing'],
      gradientFrom: '#a855f7',
      gradientTo: '#ec4899',
    },
    {
      title: 'Patent & R&D Innovation',
      skills: ['Patent Drafting', 'Technical Documentation', 'Research & Development', 'Problem Solving', 'Innovation', 'System Design', 'Architecture Design'],
      gradientFrom: '#22c55e',
      gradientTo: '#10b981',
    },
    {
      title: 'Tools, Cloud & DevOps',
      skills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Git/GitHub', 'Linux', 'Jenkins', 'Postman', 'RabbitMQ'],
      gradientFrom: '#eab308',
      gradientTo: '#f97316',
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
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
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
              Technical Arsenal
            </motion.h1>
            <div className="w-32 h-1 bg-gradient-to-r from-primary-500 via-blue-500 to-cyan-500 mx-auto rounded-full" />
            <p className="text-slate-500 mt-4">50+ Skills Across 6 Expert Categories • Industry-Leading Technologies</p>
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {skillCategories.map((category) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group relative bg-dark-surface border border-dark-border rounded-xl p-6 hover:border-primary-500/50 transition-all"
              >
                {/* Gradient bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-xl opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `linear-gradient(to right, ${category.gradientFrom}, ${category.gradientTo})`
                  }}
                />

                <h3 className="text-xl font-bold text-primary-600 mb-4">{category.title}</h3>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1 bg-opacity-10 border border-gray-500/30 rounded-full text-sm text-slate-600 hover:border-gray-300 transition-all cursor-pointer"
                      style={{
                        backgroundImage: `linear-gradient(135deg, ${category.gradientFrom}20, ${category.gradientTo}20)`,
                        backgroundColor: 'transparent'
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>

                {/* Hover effect - skill count */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="mt-4 text-xs text-gray-500"
                >
                  {category.skills.length} skills
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
