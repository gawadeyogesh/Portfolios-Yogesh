'use client'

import { Monogram, Reveal, Section } from './ui'
import { education } from '@/lib/data'

const Education = ({ preview = false }: { preview?: boolean }) => (
  <Section
    id="education"
    title="Education"
    subtitle="Academic background and qualifications"
    asPage={!preview}
    viewAll={preview ? { href: '/education', label: 'View full education details' } : undefined}
  >
    <div className="space-y-6">
      {education.map((e) => (
        <Reveal key={e.school}>
          <article className="card flex gap-4 p-6">
            <Monogram text={e.short} />
            <div className="flex-1">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="text-lg font-semibold">{e.school}</h3>
                <span className="text-sm text-muted-foreground">{e.period}</span>
              </div>
              <p className="mt-1 text-sm">{e.degree}</p>
              <p className="text-sm text-muted-foreground">{e.location}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {e.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
              {!preview && (
                <>
                  <h4 className="mt-5 text-sm font-semibold">Highlights</h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                    {e.details.map((d) => (
                      <li key={d} className="flex gap-2"><span aria-hidden>–</span>{d}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  </Section>
)

export default Education
