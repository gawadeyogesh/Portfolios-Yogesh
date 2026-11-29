import type { Metadata } from 'next'
import Projects from '@/components/Projects'
import { person } from '@/lib/site'

const title = 'Projects — FinTech Platforms & AI/ML Systems'
const description =
  `Featured engineering work by ${person.name}: Equifiz (equifiz.com), a live stock, fund and IPO research platform for Indian investors whose production backend he built; ` +
  'a CNN plus RL-GAN Road Sign Recognition system, FinTech microservices, Telegram and OCR ' +
  'automation, and the Valayantra engineering solutions website (frontend, now Project Lead & Mentor).'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/projects' },
  openGraph: { title, description, url: '/projects' },
}

export default function ProjectsPage() {
  return (
    <Projects />
  )
}
