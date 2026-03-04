import Container from './Container.jsx'
import { portfolio } from '../data/portfolio.js'

export default function Footer() {
  return (
    <footer className="py-10">
      <Container>
        <div className="glass rounded-2xl px-5 py-6 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
          <div className="text-sm text-slate-300/75">
            <span className="text-slate-100/90 font-medium">{portfolio.name}</span> •{' '}
            <span>{new Date().getFullYear()}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <a href="#about" className="text-slate-200/75 hover:text-white">
              About
            </a>
            <a href="#projects" className="text-slate-200/75 hover:text-white">
              Projects
            </a>
            <a href="#contact" className="text-slate-200/75 hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}

