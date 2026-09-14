import type { Metadata } from 'next'
import About from '@/components/About'
import { person } from '@/lib/site'

const title = 'About — AI/ML & R&D Professional'
const description =
  `${person.name} is an AI/ML & R&D Professional at ${person.employer}, working across ` +
  'Computer Vision, Machine Learning and Full Stack Development. B.Tech CSE with 9.13 CGPA, ' +
  'published Indian Utility Patent author and NPTEL Java Gold Medalist.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/about' },
  openGraph: { title, description, url: '/about' },
}

export default function AboutPage() {
  return (
    <div className="pt-20">
      <About />
    </div>
  )
}
