'use client'

import { motion } from 'framer-motion'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t-2 border-primary-500/30 py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-primary-500/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-lg md:text-xl font-semibold text-slate-900">
            © {currentYear} Yogesh Gavade. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
