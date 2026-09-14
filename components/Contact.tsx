'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Download } from 'lucide-react'
import { useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import { socialLinks } from '@/lib/site'

const Contact = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  useEffect(() => {
    // Initialize EmailJS
    emailjs.init('YOUR_EMAILJS_PUBLIC_KEY')
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Send email using EmailJS
      await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
        to_email: 'yogeshgawade798@gmail.com',
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        reply_to: formData.email,
      })

      setSubmitStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setSubmitStatus('idle'), 3000)
    } catch (error) {
      console.error('Error sending email:', error)
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus('idle'), 3000)
    } finally {
      setIsSubmitting(false)
    }
  }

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

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'yogeshgawade798@gmail.com',
      href: 'mailto:yogeshgawade798@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 7020380723',
      href: 'tel:+917020380723',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Solapur, India',
      href: '#',
    },
    {
      icon: Download,
      label: 'Download',
      value: 'Resume (PDF)',
      href: '/Yogesh-Gavade-Resume.pdf',
      download: true,
    },
  ]

  const socials = [
    {
      icon: Linkedin,
      href: socialLinks.linkedin,
      label: 'LinkedIn',
    },
    {
      icon: Github,
      href: socialLinks.github,
      label: 'GitHub',
    },
  ]

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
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
              Let's Collaborate
            </motion.h1>
            <div className="w-32 h-1 bg-gradient-to-r from-primary-500 via-blue-500 to-cyan-500 mx-auto rounded-full" />
            <p className="text-slate-500 mt-4">Reach Out • Start a Conversation • Build Together</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div variants={itemVariants} className="space-y-6">
              {/* Contact Methods - Vertical Layout */}
              {contactMethods.map((method) => {
                const Icon = method.icon
                return (
                  <motion.a
                    key={method.label}
                    href={method.href}
                    download={method.download ? 'Yogesh-Gavade-Resume.pdf' : undefined}
                    target={method.download ? undefined : '_blank'}
                    rel={method.download ? undefined : 'noopener noreferrer'}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="flex items-center gap-4 p-4 rounded-lg bg-gradient-to-r from-primary-500/10 to-blue-500/10 border border-primary-500/30 hover:border-primary-500/70 transition-all group"
                  >
                    <motion.div
                      whileHover={{ scale: 1.15, rotate: 10 }}
                      className="p-3 bg-primary-500/20 rounded-lg flex-shrink-0 group-hover:bg-primary-500/30 transition-colors"
                    >
                      <Icon size={24} className="text-primary-700" />
                    </motion.div>
                    <div className="flex-1">
                      <p className="text-sm md:text-base font-semibold text-primary-700">{method.label}</p>
                      <p className="text-base md:text-lg font-bold text-slate-900">{method.value}</p>
                    </div>
                  </motion.a>
                )
              })}

              {/* Social Links */}
              <motion.div variants={itemVariants} className="pt-8 border-t-2 border-primary-500/30">
                <h3 className="text-lg font-semibold text-primary-700 mb-6">Connect With Me</h3>
                <div className="flex gap-4 flex-wrap">
                  {socials.map((social) => {
                    const Icon = social.icon
                    return (
                      <motion.a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.15, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-14 h-14 bg-gradient-to-br from-primary-500/20 to-blue-500/20 border-2 border-primary-500/40 rounded-lg flex items-center justify-center text-primary-700 hover:text-primary-900 hover:border-primary-500 transition-all shadow-lg hover:shadow-primary-500/30 group"
                      >
                        <Icon size={24} className="group-hover:text-primary-700" />
                      </motion.a>
                    )
                  })}
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.form
              variants={itemVariants}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-semibold text-primary-600 mb-2">
                  Name *
                </label>
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-dark-surface border border-dark-border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-primary-500/50 transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-primary-600 mb-2">
                  Email *
                </label>
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-dark-surface border border-dark-border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-primary-500/50 transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-primary-600 mb-2">
                  Subject *
                </label>
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 bg-dark-surface border border-dark-border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-primary-500/50 transition-colors"
                  placeholder="Subject"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-primary-600 mb-2">
                  Message *
                </label>
                <motion.textarea
                  whileFocus={{ scale: 1.02 }}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-dark-surface border border-dark-border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-primary-500/50 transition-colors resize-none"
                  rows={5}
                  placeholder="Your message..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={isSubmitting}
                className={`w-full px-8 py-3 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-primary-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </motion.button>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-700 text-center"
                >
                  ✅ Message sent successfully! We'll contact you soon.
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-700 text-center"
                >
                  ❌ Error sending message. Please try again or email directly.
                </motion.div>
              )}
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
