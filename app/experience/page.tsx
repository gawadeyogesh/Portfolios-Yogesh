import type { Metadata } from 'next'
import Experience from '@/components/Experience'
import { person } from '@/lib/site'

const title = 'Experience — Technical Support Executive & Backend Developer'
const description =
  `Professional experience of ${person.name}: Technical Support Executive and AI/ML Engineer at ` +
  `${person.employer}, Backend Developer at Ramscript Private Limited, and B.Tech in Computer ` +
  `Science & Engineering from ${person.university}.`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/experience' },
  openGraph: { title, description, url: '/experience' },
}

export default function ExperiencePage() {
  return (
    <div className="pt-20">
      <Experience />
    </div>
  )
}
