'use client'

import { ArrowUpRight } from 'lucide-react'
import { Reveal, Rich, Section } from './ui'
import { projects, type Project } from '@/lib/data'

function ProjectCard({ p }: { p: Project }) {
  const external = p.link?.startsWith('http')
  const body = (
    <article className="card card-hover group flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold leading-snug transition-colors group-hover:text-accent">{p.title}</h3>
        {p.link && (
          <ArrowUpRight size={18} className="flex-shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        )}
      </div>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.tech.map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">
        {p.badges.map((b) => (
          <span key={b} className="badge-accent">
            {b}
          </span>
        ))}
      </div>
    </article>
  )

  if (!p.link) return body
  return (
    <a href={p.link} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className="block h-full">
      {body}
    </a>
  )
}

/** Full-width flagship card: summary, live link, contributions and module grid. */
function FeaturedProject({ p, preview }: { p: Project; preview: boolean }) {
  const f = p.featured!
  const modules = preview ? f.modules.slice(0, 6) : f.modules
  const isLive = (f.status ?? 'live') === 'live'
  return (
    <article className="card p-6 md:p-8">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-xs font-medium">
          <span className={`h-1.5 w-1.5 rounded-full ${isLive ? 'bg-green-500' : 'bg-accent'}`} aria-hidden />
          {isLive ? 'Live' : 'Source code'}
        </span>
        <span className="text-xs uppercase tracking-wider text-muted-foreground">Flagship project</span>
      </div>

      <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <h3 className="text-2xl font-semibold md:text-3xl">{p.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{f.tagline}</p>
          <p className="mt-2 text-sm text-muted-foreground">{f.role}</p>
        </div>
        {p.link && (
          <a
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            {f.linkLabel ?? `Visit ${new URL(p.link).hostname}`} <ArrowUpRight size={16} />
          </a>
        )}
      </div>

      <p className="mt-5 leading-relaxed text-muted-foreground">{p.description}</p>

      <h4 className="mt-6 text-sm font-semibold">What I built</h4>
      <ul className="mt-2 space-y-2 text-sm leading-relaxed text-muted-foreground">
        {(preview ? f.contributions.slice(0, 3) : f.contributions).map((c) => (
          <li key={c} className="flex gap-2">
            <span aria-hidden className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-foreground/50" />
            <span><Rich text={c} /></span>
          </li>
        ))}
      </ul>

      <h4 className="mt-6 text-sm font-semibold">{f.modulesTitle ?? 'Platform modules'}</h4>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((m) => (
          <div key={m.name} className="rounded-md border border-metric-border bg-metric p-3">
            <div className="text-sm font-medium">{m.name}</div>
            <div className="mt-1 text-xs leading-relaxed text-muted-foreground">{m.detail}</div>
          </div>
        ))}
      </div>
      {preview && f.modules.length > modules.length && (
        <p className="mt-3 text-xs text-muted-foreground">+ {f.modules.length - modules.length} more on the projects page</p>
      )}

      {!preview && f.challenges && (
        <>
          <h4 className="mt-6 text-sm font-semibold">Challenges &amp; solutions</h4>
          <div className="mt-3 divide-y divide-border rounded-md border border-border">
            {f.challenges.map((c) => (
              <div key={c.challenge} className="grid gap-1 p-3 text-sm sm:grid-cols-2 sm:gap-4">
                <div className="text-foreground">{c.challenge}</div>
                <div className="text-muted-foreground"><span className="font-mono text-xs text-accent">→ </span>{c.solution}</div>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="mt-6 flex flex-wrap gap-1.5">
        {p.tech.map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">
        {p.badges.map((b) => (
          <span key={b} className="badge-accent">{b}</span>
        ))}
      </div>
    </article>
  )
}

const Projects = ({ preview = false }: { preview?: boolean }) => {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)
  return (
  <Section
    id="projects"
    title={preview ? 'Featured Projects' : 'Projects'}
    subtitle="FinTech & EdTech platforms, AI/ML systems and production automation"
    asPage={!preview}
    viewAll={preview ? { href: '/projects', label: 'View all projects' } : undefined}
  >
    <div className="mb-5 space-y-5">
      {featured.map((p) => (
        <Reveal key={p.slug}>
          <FeaturedProject p={p} preview={preview} />
        </Reveal>
      ))}
    </div>
    <div className="grid gap-5 md:grid-cols-2">
      {(preview ? rest.slice(0, 2) : rest).map((p, i) => (
        <Reveal key={p.slug} delay={(i % 2) * 0.05} className="h-full">
          <ProjectCard p={p} />
        </Reveal>
      ))}
    </div>
  </Section>
  )
}

export default Projects
