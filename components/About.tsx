'use client'

import { Check } from 'lucide-react'
import { Reveal, Rich, Section } from './ui'
import { about } from '@/lib/data'

const About = ({ preview = false }: { preview?: boolean }) => {
  const paragraphs = preview ? about.paragraphs.slice(0, 2) : about.paragraphs

  return (
    <Section
      id="about"
      title="About"
      subtitle={about.subtitle}
      asPage={!preview}
      viewAll={preview ? { href: '/about', label: 'Read more about my background and what drives my work' } : undefined}
    >
      <Reveal className="space-y-4 text-lg leading-relaxed text-muted-foreground">
        {paragraphs.map((p) => (
          <p key={p}>
            <Rich text={p} />
          </p>
        ))}
      </Reveal>

      {!preview && (
        <Reveal className="mt-10">
          <h3 className="mb-4 text-xl font-semibold">What I focus on</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {about.highlights.map((h) => (
              <li key={h} className="card flex items-start gap-3 p-4 text-sm">
                <Check size={16} className="mt-0.5 flex-shrink-0 text-accent" />
                {h}
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </Section>
  )
}

export default About
