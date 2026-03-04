import { motion as Motion } from 'framer-motion'
import About from './components/About.jsx'
import Achievements from './components/Achievements.jsx'
import Certificates from './components/Certificates.jsx'
import Contact from './components/Contact.jsx'
import Education from './components/Education.jsx'
import Experience from './components/Experience.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import LeetCodeStats from './components/LeetCodeStats.jsx'
import Navbar from './components/Navbar.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'

function BackgroundOrbs() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <Motion.div
        className="absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-sky-500/10 blur-3xl"
        animate={{ x: [0, 30, -10, 0], y: [0, 18, -6, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <Motion.div
        className="absolute top-24 -right-24 h-[520px] w-[520px] rounded-full bg-violet-500/10 blur-3xl"
        animate={{ x: [0, -22, 14, 0], y: [0, -14, 10, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <Motion.div
        className="absolute -bottom-28 left-1/3 h-[520px] w-[520px] rounded-full bg-emerald-500/8 blur-3xl"
        animate={{ x: [0, 18, -14, 0], y: [0, -16, 8, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen">
      <BackgroundOrbs />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certificates />
        <Achievements />
        <LeetCodeStats />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
