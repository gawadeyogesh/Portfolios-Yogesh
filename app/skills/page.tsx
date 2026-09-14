import type { Metadata } from 'next'
import Skills from '@/components/Skills'
import { person } from '@/lib/site'

const title = 'Technical Skills — AI/ML, Java, Python, Next.js'
const description =
  `Technical skill set of ${person.name}: TensorFlow, PyTorch, CNN and Computer Vision; ` +
  'Java, Python, TypeScript and SQL; Next.js, React, Node.js and Spring Boot; ' +
  'PostgreSQL, MongoDB and Redis; AWS, Azure, Docker and Kubernetes.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/skills' },
  openGraph: { title, description, url: '/skills' },
}

export default function SkillsPage() {
  return (
    <div className="pt-20">
      <Skills />
    </div>
  )
}
