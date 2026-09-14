import type { Metadata } from 'next'
import Patents from '@/components/Patents'
import { person } from '@/lib/site'

const title = 'Published Patent — Road Sign Recognition using CNN and RL-GAN'
const description =
  `Published Indian Utility Patent (Application No. 202621072786) by ${person.name}: a Road Sign ` +
  'Recognition System using CNN classification and Reinforcement Learning Guided GAN-based ' +
  'reconstruction for damaged road signs.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/patents' },
  openGraph: { title, description, url: '/patents' },
}

export default function PatentsPage() {
  return (
    <div className="pt-20">
      <Patents />
    </div>
  )
}
