'use client'

import { ArrowUpRight } from 'lucide-react'
import { Monogram, Reveal, Rich, Section } from './ui'
import { experience } from '@/lib/data'

const Experience = ({ preview = false }: { preview?: boolean }) => (
  <Section
    id="experience"
    title="Experience"
    subtitle="Current and recent positions"
    asPage={!preview}
    viewAll={preview ? { href: '/experience', label: 'View all experience' } : undefined}
  >
    <div className="space-y-6">
      {experience.map((x, i) => (
        <Reveal key={x.company} delay={i * 0.05}>
          <article className="card flex gap-4 p-6">
            <Monogram text={x.short} />
            <div className="flex-1">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="text-lg font-semibold">{x.company}</h3>
                <span className="text-sm text-muted-foreground">{x.period}</span>
              </div>
              <p className="mt-1 text-sm">
                {x.role} <span className="text-muted-foreground">· {x.location}</span>
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {(preview ? x.bullets.slice(0, 3) : x.bullets).map((b) => (
                  <li key={b} className="flex gap-2">
                    <span aria-hidden className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-foreground/50" />
                    <span><Rich text={b} /></span>
                  </li>
                ))}
              </ul>
              {x.links && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {x.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tag inline-flex items-center gap-1 transition-colors hover:text-accent"
                    >
                      {l.label} <ArrowUpRight size={12} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  </Section>
)

export default Experience
