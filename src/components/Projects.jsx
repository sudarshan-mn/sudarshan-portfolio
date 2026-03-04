import { FiExternalLink, FiGithub } from 'react-icons/fi'
import Container from './Container.jsx'
import SectionHeading from './SectionHeading.jsx'
import { Item, Stagger } from './Reveal.jsx'
import { portfolio } from '../data/portfolio.js'

function TechPill({ label }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200/80">
      {label}
    </span>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section py-14 sm:py-18">
      <Container>
        <SectionHeading
          eyebrow="Projects"
          title="Production-style backend systems"
          subtitle="A few projects that showcase secure authentication, clean REST APIs, and scalable backend architecture."
        />

        <Stagger>
          <div className="grid lg:grid-cols-3 gap-4">
            {portfolio.projects.map((p) => (
              <Item key={p.title}>
                <article className="glass glass-hover rounded-3xl overflow-hidden h-full flex flex-col">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/25" />
                    <img
                      src={p.image}
                      alt={`${p.title} illustration`}
                      className="h-48 w-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  <div className="p-6 flex flex-col gap-4 flex-1">
                    <div>
                      <h3 className="text-base font-semibold text-slate-50">{p.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300/80">
                        {p.description}
                      </p>
                    </div>

                    <div>
                      <div className="text-xs uppercase tracking-[0.2em] text-slate-300/65">
                        Highlights
                      </div>
                      <ul className="mt-2 space-y-1.5 text-sm text-slate-200/80">
                        {p.features.slice(0, 5).map((f) => (
                          <li key={f} className="flex gap-2">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/35 shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <TechPill key={t} label={t} />
                      ))}
                    </div>

                    <div className="mt-auto flex items-center gap-2">
                      <a
                        className="btn btn-primary flex-1"
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <FiGithub /> GitHub
                      </a>
                      <a className="btn" href={p.repo} target="_blank" rel="noreferrer">
                        <FiExternalLink />
                      </a>
                    </div>
                  </div>
                </article>
              </Item>
            ))}
          </div>
        </Stagger>
      </Container>
    </section>
  )
}

