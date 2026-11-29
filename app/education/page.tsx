import type { Metadata } from 'next'
import Education from '@/components/Education'
import { person } from '@/lib/site'

const title = 'Education — B.Tech Computer Science & Engineering'
const description =
  `${person.name} holds a B.Tech in Computer Science & Engineering from ${person.university} ` +
  'with a 9.13 CGPA, Academic Rank Holder and Best Outgoing Student.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/education' },
  openGraph: { title, description, url: '/education' },
}

export default function EducationPage() {
  return <Education />
}
