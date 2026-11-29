'use client'

import { Award } from 'lucide-react'
import { Reveal, Section } from './ui'
import { certifications } from '@/lib/data'

const Certifications = ({ preview = false }: { preview?: boolean }) => (
  <Section
    id="certifications"
    title="Certifications & Awards"
    subtitle="Recognition and continuous learning"
    asPage={!preview}
    viewAll={preview ? { href: '/certifications', label: 'View all certifications' } : undefined}
  >
    <div className="grid gap-4 sm:grid-cols-2">
      {(preview ? certifications.slice(0, 4) : certifications).map((c, i) => (
        <Reveal key={c.title} delay={(i % 2) * 0.05} className="h-full">
          <div className="card card-hover flex h-full gap-4 p-5">
            <Award size={18} className="mt-0.5 flex-shrink-0 text-muted-foreground" />
            <div>
              <h3 className="font-sans text-sm font-semibold">{c.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {c.issuer} · {c.year}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{c.note}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
)

export default Certifications
