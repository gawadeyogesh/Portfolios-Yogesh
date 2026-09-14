import type { Metadata } from 'next'
import Certifications from '@/components/Certifications'
import { person } from '@/lib/site'

const title = 'Certifications — NPTEL Gold Medalist & Oracle Cloud AI'
const description =
  `Certifications earned by ${person.name}: NPTEL Java Gold Medalist (top 2% of 16,000+ ` +
  'participants), Introduction to Machine Learning from IIT Madras, Oracle Cloud Infrastructure ' +
  'AI Foundations Associate and Generative AI Professional, and Smart India Hackathon 2024.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/certifications' },
  openGraph: { title, description, url: '/certifications' },
}

export default function CertificationsPage() {
  return (
    <div className="pt-20">
      <Certifications />
    </div>
  )
}
