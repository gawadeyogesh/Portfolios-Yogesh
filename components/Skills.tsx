'use client'

import { Reveal, Section } from './ui'
import { skillGroups } from '@/lib/data'

const Skills = ({ preview = false }: { preview?: boolean }) => (
  <Section
    id="skills"
    title="Skills"
    subtitle="Technical expertise and tools"
    asPage={!preview}
    viewAll={preview ? { href: '/skills', label: 'View all skills' } : undefined}
  >
    <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
      {(preview ? skillGroups.slice(0, 4) : skillGroups).map((g, i) => (
        <Reveal key={g.title} delay={(i % 2) * 0.05}>
          <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            {g.title}
          </h3>
          <div className="flex flex-wrap gap-2">
            {g.skills.map((s) => (
              <span
                key={s}
                className="rounded-full border border-border px-3 py-1.5 text-sm transition-colors hover:border-accent hover:text-accent"
              >
                {s}
              </span>
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
)

export default Skills
