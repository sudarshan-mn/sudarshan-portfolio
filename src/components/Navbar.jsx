import { useEffect, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { FiMenu, FiX, FiGithub, FiLinkedin } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import Container from './Container.jsx'
import { portfolio } from '../data/portfolio.js'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

function Socials({ className = '' }) {
  const links = [
    { label: 'LinkedIn', href: portfolio.links.linkedin, Icon: FiLinkedin },
    { label: 'GitHub', href: portfolio.links.github, Icon: FiGithub },
    { label: 'LeetCode', href: portfolio.links.leetcode, Icon: SiLeetcode },
  ]

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          className="btn !px-3 !py-2"
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          title={label}
        >
          <Icon className="text-base" />
        </a>
      ))}
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <Container className="py-3">
        <div className="glass rounded-2xl px-3 sm:px-4 py-3 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-white/7 border border-white/10 grid place-items-center">
              <span className="text-sm font-semibold tracking-tight gradient-text">SM</span>
            </div>
            <div className="hidden sm:block leading-tight">
              <div className="text-sm font-semibold text-slate-50">{portfolio.name}</div>
              <div className="text-xs text-slate-300/70">{portfolio.title}</div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-2 rounded-xl text-sm text-slate-200/80 hover:text-white hover:bg-white/5 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Socials className="hidden sm:flex" />

            <a href="#contact" className="btn btn-primary hidden sm:inline-flex">
              Let&apos;s talk
            </a>

            <button
              type="button"
              className="lg:hidden btn !px-3 !py-2"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <FiX className="text-lg" /> : <FiMenu className="text-lg" />}
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {open ? (
          <Motion.div
            className="lg:hidden fixed inset-0 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/55"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />

            <Motion.div
              className="absolute left-1/2 top-[76px] w-[min(92vw,740px)] -translate-x-1/2 glass rounded-2xl p-4"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              <div className="grid sm:grid-cols-2 gap-2">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 text-sm text-slate-200/85 hover:text-white hover:bg-white/6 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <Socials />
                <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary">
                  Contact
                </a>
              </div>
            </Motion.div>
          </Motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

