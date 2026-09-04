import dynamic from 'next/dynamic'
import { Suspense } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'

// Lazy load components for better performance
const About = dynamic(() => import('@/components/About'), {
  loading: () => <div className="h-96" />,
  ssr: true,
})

const Skills = dynamic(() => import('@/components/Skills'), {
  loading: () => <div className="h-96" />,
  ssr: true,
})

const Projects = dynamic(() => import('@/components/Projects'), {
  loading: () => <div className="h-96" />,
  ssr: true,
})

const Experience = dynamic(() => import('@/components/Experience'), {
  loading: () => <div className="h-96" />,
  ssr: true,
})

const Patents = dynamic(() => import('@/components/Patents'), {
  loading: () => <div className="h-96" />,
  ssr: true,
})

const Certifications = dynamic(() => import('@/components/Certifications'), {
  loading: () => <div className="h-96" />,
  ssr: true,
})

const Contact = dynamic(() => import('@/components/Contact'), {
  loading: () => <div className="h-96" />,
  ssr: true,
})

const Footer = dynamic(() => import('@/components/Footer'), {
  loading: () => <div className="h-20" />,
  ssr: true,
})

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Header />
      <Hero />
      <Suspense fallback={<div className="h-96" />}>
        <About />
      </Suspense>
      <Suspense fallback={<div className="h-96" />}>
        <Skills />
      </Suspense>
      <Suspense fallback={<div className="h-96" />}>
        <Projects />
      </Suspense>
      <Suspense fallback={<div className="h-96" />}>
        <Experience />
      </Suspense>
      <Suspense fallback={<div className="h-96" />}>
        <Patents />
      </Suspense>
      <Suspense fallback={<div className="h-96" />}>
        <Certifications />
      </Suspense>
      <Suspense fallback={<div className="h-96" />}>
        <Contact />
      </Suspense>
      <Suspense fallback={<div className="h-20" />}>
        <Footer />
      </Suspense>
    </main>
  )
}
