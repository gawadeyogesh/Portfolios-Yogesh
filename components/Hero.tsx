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
  <section className="relative pt-32 pb-16 md:pt-40 md:pb-20">
    <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />
    <div className="mx-auto max-w-4xl px-6">
      <div className="flex flex-col-reverse gap-10 md:flex-row md:items-start md:justify-between">
        <div className="flex-1">
          <motion.div {...fade(0)} className="mb-5 flex flex-wrap items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Open to opportunities
            </span>
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <MapPin size={14} />
              {person.city}, {person.region}
            </span>
          </motion.div>

          <motion.h1 {...fade(0.05)} className="text-5xl font-bold leading-[1.05] md:text-7xl">
            {person.firstName} <span className="text-accent">{person.lastName}</span>
          </motion.h1>

          <motion.p {...fade(0.1)} className="mt-4 text-lg text-muted-foreground md:text-xl">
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
            className="h-36 w-36 rotate-2 rounded-2xl border border-border object-cover shadow-[8px_8px_0_0_hsl(var(--hover-accent)/0.35)] transition-transform duration-300 hover:rotate-0 md:h-48 md:w-48"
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
