'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

/** Fades content up once as it scrolls into view. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const sectionOrder = ['impact', 'about', 'education', 'experience', 'projects', 'patents', 'skills', 'certifications', 'contact']

/** A page section: numbered mono label, display heading, muted subtitle, content, optional "View all" link. */
export function Section({
  id,
  title,
  subtitle,
  children,
  viewAll,
  asPage = false,
}: {
  id: string
  title: string
  subtitle?: string
  children: ReactNode
  viewAll?: { href: string; label: string }
  asPage?: boolean
}) {
  const Heading = asPage ? 'h1' : 'h2'
  return (
    <section id={id} className={`scroll-mt-20 ${asPage ? 'pt-28 pb-20' : 'py-16 md:py-20'}`}>
      <div className="mx-auto max-w-4xl px-6">
        <Reveal className="mb-10">
          <p className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent">
            <span>{String(sectionOrder.indexOf(id) + 1).padStart(2, '0')} / {id}</span>
            <span className="h-px w-12 bg-accent/40" aria-hidden />
          </p>
          <Heading className={`${asPage ? 'text-4xl md:text-5xl' : 'text-3xl md:text-4xl'} font-semibold`}>{title}</Heading>
          {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
        </Reveal>
        {children}
        {viewAll && (
          <Reveal className="mt-10">
            <Link
              href={viewAll.href}
              className="group inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
            >
              {viewAll.label}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  )
}

/** Renders a string where **double-asterisk** spans become bold. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={i} className="font-semibold text-foreground">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  )
}

/** Square initials tile, used in place of an organisation logo. */
export function Monogram({ text }: { text: string }) {
  return (
    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg border border-border bg-muted font-mono text-sm font-semibold text-accent">
      {text}
    </div>
  )
}

export function Divider() {
  return <div className="mx-auto max-w-4xl px-6"><hr className="border-border" /></div>
}
