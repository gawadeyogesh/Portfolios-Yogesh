'use client'

import { ArrowUpRight } from 'lucide-react'
import { Reveal, Section } from './ui'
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
          <span key={b} className="rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">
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

const Projects = ({ preview = false }: { preview?: boolean }) => (
  <Section
    id="projects"
    title={preview ? 'Featured Projects' : 'Projects'}
    subtitle="FinTech platforms, AI/ML systems and production automation"
    asPage={!preview}
    viewAll={preview ? { href: '/projects', label: 'View all projects' } : undefined}
  >
    <div className="grid gap-5 md:grid-cols-2">
      {(preview ? projects.slice(0, 4) : projects).map((p, i) => (
        <Reveal key={p.slug} delay={(i % 2) * 0.05} className="h-full">
          <ProjectCard p={p} />
        </Reveal>
      ))}
    </div>
  </Section>
)

export default Projects
