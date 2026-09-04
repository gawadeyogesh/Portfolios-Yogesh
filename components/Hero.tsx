'use client'

import { motion } from 'framer-motion'
import { Download, Github, Linkedin, Mail } from 'lucide-react'
import Image from 'next/image'
import emailjs from '@emailjs/browser'
import { useEffect } from 'react'

const Hero = () => {
  useEffect(() => {
    // Initialize EmailJS
    emailjs.init('YOUR_EMAILJS_PUBLIC_KEY')
  }, [])

  const handleResumeDownload = async () => {
    try {
      // Send download notification email
      await emailjs.send('YOUR_SERVICE_ID', 'YOUR_DOWNLOAD_TEMPLATE_ID', {
        to_email: 'yogeshgawade798@gmail.com',
        download_time: new Date().toLocaleString(),
        message: 'Someone downloaded your resume',
      })
    } catch (error) {
      console.log('Download tracked')
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        animate={{ float: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-20 left-10 w-72 h-72 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"
      />
      <motion.div
        animate={{ float: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 gap-10 items-center"
        >
          {/* Left side - Text content */}
          <motion.div variants={itemVariants} className="space-y-8">
            {/* Welcome Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-primary-500/15 to-blue-500/15 border border-primary-500/40 rounded-full backdrop-blur-md hover:border-primary-500/70 transition-all duration-300"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 bg-primary-400 rounded-full"
              />
              <span className="text-primary-300 text-sm font-medium">Welcome to my portfolio</span>
            </motion.div>

            {/* Main Name - LARGE & PROMINENT */}
            <motion.div
              variants={itemVariants}
              className="space-y-4 pt-4"
            >
              <motion.h1
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-4xl md:text-5xl font-black leading-tight text-white drop-shadow-lg"
              >
                Gavade Yogesh
              </motion.h1>

              <motion.h2
                className="text-xl md:text-2xl font-bold text-cyan-300"
              >
                AI/ML & R&D Expert
              </motion.h2>

              <motion.p
                className="text-sm md:text-base text-gray-200 font-semibold pt-2"
              >
                Full Stack Development Specialist | Software Innovation Leader
              </motion.p>
            </motion.div>

            {/* Professional Details Grid */}
            <motion.div variants={itemVariants} className="space-y-4">
              {/* Card 1 - AI/ML & R&D */}
              <motion.div
                whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.15)' }}
                className="group relative overflow-hidden rounded-xl border border-primary-500/30 bg-gradient-to-br from-primary-500/10 to-blue-500/10 p-4 transition-all duration-300 hover:border-primary-500/60"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(96, 165, 250, 0.05))'}} />
                <div className="relative space-y-2">
                  <p className="text-lg md:text-xl font-bold text-primary-300">
                    AI/ML & R&D Professional
                  </p>
                  <p className="text-sm md:text-base text-blue-200 font-medium">
                    Software & Full Stack Development
                  </p>
                </div>
              </motion.div>

              {/* Card 2 - Patent */}
              <motion.div
                whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(34, 197, 94, 0.15)' }}
                className="group relative overflow-hidden rounded-xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 to-green-500/10 p-4 transition-all duration-300 hover:border-emerald-500/60"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(74, 222, 128, 0.05))'}} />
                <div className="relative space-y-2">
                  <p className="text-lg md:text-xl font-bold text-emerald-300">
                    Published Patent Author
                  </p>
                  <p className="text-sm md:text-base text-emerald-100 font-medium">
                    Indian Utility Patent - Road Sign Recognition
                  </p>
                </div>
              </motion.div>

              {/* Card 3 - Tech Stack */}
              <motion.div
                whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(168, 85, 247, 0.15)' }}
                className="group relative overflow-hidden rounded-xl border border-purple-500/30 bg-gradient-to-br from-purple-500/10 to-pink-500/10 p-4 transition-all duration-300 hover:border-purple-500/60"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.1), rgba(236, 72, 153, 0.05))'}} />
                <div className="relative space-y-2">
                  <p className="text-lg md:text-xl font-bold text-purple-300">
                    Technical Expertise
                  </p>
                  <p className="text-sm md:text-base text-purple-100 font-medium">
                    Computer Vision, Machine Learning, Java, Python, SQL, Next.js
                  </p>
                </div>
              </motion.div>

              {/* Card 4 - Current Role */}
              <motion.div
                whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.2)' }}
                className="group relative overflow-hidden rounded-xl border-2 border-blue-500/40 bg-gradient-to-br from-blue-500/15 via-cyan-500/10 to-blue-500/10 p-4 transition-all duration-300 hover:border-blue-500/70"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(6, 182, 212, 0.08))'}} />
                <div className="relative space-y-2">
                  <p className="text-xs md:text-sm font-semibold text-gray-300 uppercase tracking-wider">Currently at</p>
                  <p className="text-lg md:text-xl font-bold text-blue-200">
                    Ajinkya Chemtech Private Limited
                  </p>
                  <p className="text-sm md:text-base text-gray-300">
                    Technical Support Executive - AI/ML Development
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <motion.a
                href="#contact"
                whileHover={{ y: -3, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="px-7 py-3 bg-gradient-to-r from-primary-500 to-blue-500 rounded-xl font-semibold text-sm md:text-base text-white hover:shadow-xl transition-all duration-300"
              >
                Get In Touch
              </motion.a>
              <motion.a
                href="/Yogesh-Gavade-Resume.pdf"
                download="Yogesh-Gavade-Resume.pdf"
                onClick={handleResumeDownload}
                whileHover={{ y: -3, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.2)' }}
                whileTap={{ scale: 0.95 }}
                className="px-7 py-3 border-2 border-primary-500 rounded-xl font-semibold text-sm md:text-base text-primary-300 bg-primary-500/5 hover:bg-primary-500/10 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Download size={18} /> Download Resume
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex gap-3 pt-4"
            >
              {[
                { icon: Linkedin, href: 'https://linkedin.com/in/yogesh-gavade-a08390260', label: 'LinkedIn', color: 'from-blue-500/20 to-blue-500/5' },
                { icon: Github, href: 'https://github.com/yogeshgawade798', label: 'GitHub', color: 'from-slate-500/20 to-slate-500/5' },
                { icon: Mail, href: 'mailto:yogeshgawade798@gmail.com', label: 'Email', color: 'from-red-500/20 to-red-500/5' },
              ].map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -5, scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-12 h-12 rounded-lg border border-primary-500/30 flex items-center justify-center text-primary-300 hover:text-white transition-all duration-300 hover:shadow-lg`}
                    style={{background: `linear-gradient(135deg, var(--tw-gradient-stops))`}}
                  >
                    <Icon size={20} />
                  </motion.a>
                )
              })}
            </motion.div>
          </motion.div>

          {/* Right side - Profile Image */}
          <motion.div
            variants={itemVariants}
            className="relative hidden md:block"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="relative w-80 h-80 mx-auto"
            >
              {/* Animated border */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 bg-gradient-to-r from-primary-500 via-blue-500 to-primary-600 rounded-2xl opacity-20 blur-xl"
              />

              {/* Image container */}
              <div className="relative w-full h-full bg-gradient-to-br from-primary-500/20 to-blue-500/20 rounded-2xl border border-primary-500/30 overflow-hidden flex items-center justify-center">
                <Image
                  src="/profile.jpeg"
                  alt="Yogesh Gavade"
                  width={320}
                  height={320}
                  priority
                  className="object-cover w-full h-full"
                />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
