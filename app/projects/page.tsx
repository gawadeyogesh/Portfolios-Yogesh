import type { Metadata } from 'next'
import Projects from '@/components/Projects'
import { person } from '@/lib/site'

const title = 'Projects — FinTech Platforms & AI/ML Systems'
const description =
  `Featured engineering work by ${person.name}: Equifiz investment and market analysis platform, ` +
  'a CNN plus RL-GAN Road Sign Recognition system, FinTech microservices, Telegram and OCR ' +
  'automation, and the Valayantra platform.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/projects' },
  openGraph: { title, description, url: '/projects' },
}

export default function ProjectsPage() {
  return (
    <div className="pt-20">
      <Projects />
    </div>
  )
}
