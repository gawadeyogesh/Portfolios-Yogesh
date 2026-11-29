'use client'

import { Reveal, Section } from './ui'
import { patent, researchInterests } from '@/lib/data'

const Patents = ({ preview = false }: { preview?: boolean }) => (
  <Section
    id="patents"
    title="Patents & Research"
    subtitle="Publications and research interests"
    asPage={!preview}
    viewAll={preview ? { href: '/patents', label: 'View full patent details' } : undefined}
  >
    <Reveal>
      <article className="card p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">{patent.status}</span>
          <span className="text-sm text-muted-foreground">{patent.date}</span>
        </div>
        <h3 className="mt-3 text-lg font-semibold leading-snug">{patent.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          {patent.venue} · Role: {patent.role}
        </p>

        {!preview && (
          <>
            <p className="mt-5 leading-relaxed text-muted-foreground">{patent.summary}</p>

            <h4 className="mt-6 text-sm font-semibold">Technologies used</h4>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {patent.tech.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>

            <h4 className="mt-6 text-sm font-semibold">Key responsibilities</h4>
            <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
              {patent.responsibilities.map((r) => (
                <li key={r} className="flex gap-2"><span aria-hidden>–</span>{r}</li>
              ))}
            </ul>
          </>
        )}
      </article>
    </Reveal>

    <Reveal className="mt-10">
      <h3 className="mb-4 text-xl font-semibold">Research Interests</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        {researchInterests.map((g) => (
          <div key={g.title} className="card p-5">
            <h4 className="text-sm font-semibold">{g.title}</h4>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {g.items.map((it) => (
                <span key={it} className="tag">{it}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  </Section>
)

export default Patents
