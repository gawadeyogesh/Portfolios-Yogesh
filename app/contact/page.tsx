import type { Metadata } from 'next'
import Contact from '@/components/Contact'
import { person } from '@/lib/site'

const title = 'Contact — Hire or Collaborate'
const description =
  `Get in touch with ${person.name} for AI/ML, R&D and Full Stack Development roles or ` +
  `collaborations. Based in ${person.city}, ${person.region}, India. Resume available to download.`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/contact' },
  openGraph: { title, description, url: '/contact' },
}

export default function ContactPage() {
  return (
    <div className="pt-20">
      <Contact />
    </div>
  )
}
