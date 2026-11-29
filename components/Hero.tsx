'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import SocialLinks from './SocialLinks'
import { Rich } from './ui'
import { intro, tagline } from '@/lib/data'
import { person } from '@/lib/site'

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

const Hero = () => (
  <section className="pt-32 pb-16 md:pt-40 md:pb-20">
    <div className="mx-auto max-w-4xl px-6">
      <div className="flex flex-col-reverse gap-10 md:flex-row md:items-start md:justify-between">
        <div className="flex-1">
          <motion.div {...fade(0)} className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin size={14} />
            {person.city}, {person.region}, {person.country}
          </motion.div>

          <motion.h1 {...fade(0.05)} className="text-5xl font-semibold leading-[1.05] md:text-6xl">
            {person.name}
          </motion.h1>

          <motion.p {...fade(0.1)} className="mt-4 font-serif text-xl italic text-muted-foreground md:text-2xl">
            {tagline}
          </motion.p>

          <motion.div {...fade(0.15)}>
            <SocialLinks className="mt-6" />
          </motion.div>
        </div>

        <motion.div {...fade(0)} className="flex-shrink-0">
          <Image
            src="/profile.jpeg"
            alt={`${person.name} — ${person.jobTitle}`}
            width={176}
            height={176}
            priority
            className="h-36 w-36 rounded-full border border-border object-cover grayscale-[15%] md:h-44 md:w-44"
          />
        </motion.div>
      </div>

      <motion.div {...fade(0.2)} className="mt-10 space-y-4 text-lg leading-relaxed text-muted-foreground">
        {intro.map((p) => (
          <p key={p}>
            <Rich text={p} />
          </p>
        ))}
      </motion.div>

      <motion.div {...fade(0.25)} className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Get in touch <ArrowRight size={16} />
        </Link>
        <a
          href="/Yogesh-Gavade-Resume.pdf"
          download="Yogesh-Gavade-Resume.pdf"
          className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-foreground/40"
        >
          <Download size={16} /> Download resume
        </a>
      </motion.div>
    </div>
  </section>
)

export default Hero
