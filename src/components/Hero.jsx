import { motion as Motion } from 'framer-motion'
import { FiArrowRight, FiDownload, FiGithub, FiMail, FiMapPin } from 'react-icons/fi'
import Container from './Container.jsx'
import { portfolio } from '../data/portfolio.js'

const easeOut = [0.22, 1, 0.36, 1]

export default function Hero() {
  return (
    <section id="top" className="pt-28 sm:pt-32 pb-14 sm:pb-18">
      <Container>
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <Motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200/75"
            >
              <FiMapPin className="text-sm" />
              <span>{portfolio.location}</span>
              <span className="mx-1 h-1 w-1 rounded-full bg-white/25" />
              <span className="text-slate-200/70">{portfolio.title}</span>
            </Motion.div>

            <Motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: easeOut, delay: 0.08 }}
              className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-50"
            >
              Hi, I&apos;m <span className="gradient-text">{portfolio.name}</span>
            </Motion.h1>

            <Motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: easeOut, delay: 0.16 }}
              className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300/85"
            >
              {portfolio.tagline}
            </Motion.p>

            <Motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut, delay: 0.24 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <a href="#projects" className="btn btn-primary">
                View projects <FiArrowRight />
              </a>
              <a href="#contact" className="btn">
                Contact <FiMail />
              </a>
              <a
                href={portfolio.links.github}
                target="_blank"
                rel="noreferrer"
                className="btn"
              >
                GitHub <FiGithub />
              </a>
              <a
                href="/Sudarshan_Java_FullStack_resume.pdf"
                className="btn"
                download
              >
                Download resume <FiDownload />
              </a>
            </Motion.div>

            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.36 }}
              className="mt-10 grid sm:grid-cols-3 gap-3"
            >
              <div className="glass glass-hover rounded-2xl p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-slate-300/70">
                  Focus
                </div>
                <div className="mt-2 text-sm text-slate-100/90">Backend engineering</div>
                <div className="mt-1 text-xs text-slate-300/70">
                  Spring Boot • Security • REST
                </div>
              </div>
              <div className="glass glass-hover rounded-2xl p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-slate-300/70">
                  LeetCode
                </div>
                <div className="mt-2 text-sm text-slate-100/90">170+ problems solved</div>
                <div className="mt-1 text-xs text-slate-300/70">DSA • Patterns • Practice</div>
              </div>
              <div className="glass glass-hover rounded-2xl p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-slate-300/70">
                  Stack
                </div>
                <div className="mt-2 text-sm text-slate-100/90">Java + React</div>
                <div className="mt-1 text-xs text-slate-300/70">JWT • MySQL • Tailwind</div>
              </div>
            </Motion.div>
          </div>

          <div className="lg:col-span-5">
            <Motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: easeOut, delay: 0.14 }}
              className="glass rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-2xl bg-white/7 border border-white/10 grid place-items-center">
                  <span className="text-lg font-semibold gradient-text">SM</span>
                </div>
                <div>
                  <div className="text-base font-semibold text-slate-50">{portfolio.name}</div>
                  <div className="text-sm text-slate-300/75">{portfolio.title}</div>
                </div>
              </div>

              <div className="mt-6 grid gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/4 p-4">
                  <div className="text-xs uppercase tracking-[0.2em] text-slate-300/70">
                    What I build
                  </div>
                  <div className="mt-2 text-sm leading-relaxed text-slate-200/85">
                    Secure authentication, clean REST APIs, and scalable backend systems with
                    production-style architecture.
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/4 p-4">
                  <div className="text-xs uppercase tracking-[0.2em] text-slate-300/70">
                    Currently improving
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {['System design', 'Spring Security', 'API design'].map((x) => (
                      <span
                        key={x}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200/80"
                      >
                        {x}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a className="btn btn-primary w-full" href={`mailto:${portfolio.email}`}>
                  Email me <FiMail />
                </a>
                <a className="btn w-full" href="#projects">
                  Explore work <FiArrowRight />
                </a>
              </div>
            </Motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}

