'use client'

import { Reveal, Section } from './ui'
import { stats } from '@/lib/data'

const Impact = () => (
  <Section id="impact" title="By the Numbers" subtitle="Milestones across engineering, research and academics">
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.05}>
          <div className="h-full rounded-lg border border-metric-border border-l-2 border-l-accent bg-metric p-5 transition-colors hover:border-accent/50">
            <div className="font-display text-3xl font-bold text-accent md:text-4xl">{s.value}</div>
            <div className="mt-2 text-sm font-medium">{s.label}</div>
            <div className="mt-1 text-xs text-muted-foreground">{s.caption}</div>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
)

export default Impact
