import Hero from '@/components/Hero'
import Impact from '@/components/Impact'
import About from '@/components/About'
import Education from '@/components/Education'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Patents from '@/components/Patents'
import Skills from '@/components/Skills'
import Certifications from '@/components/Certifications'
import Contact from '@/components/Contact'
import { Divider } from '@/components/ui'

export default function Home() {
  return (
    <>
      <Hero />
      <Divider />
      <Impact />
      <Divider />
      <About preview />
      <Divider />
      <Education preview />
      <Divider />
      <Experience preview />
      <Divider />
      <Projects preview />
      <Divider />
      <Patents preview />
      <Divider />
      <Skills preview />
      <Divider />
      <Certifications preview />
      <Divider />
      <Contact preview />
    </>
  )
}
