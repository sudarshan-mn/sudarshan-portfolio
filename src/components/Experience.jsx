import Container from './Container.jsx'
import SectionHeading from './SectionHeading.jsx'
import { Item, Stagger } from './Reveal.jsx'
import { portfolio } from '../data/portfolio.js'
import { FiBriefcase } from 'react-icons/fi'

export default function Experience() {
  return (
    <section id="experience" className="section py-14 sm:py-18">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Hands-on full stack training"
          subtitle="Focused on backend development, API design, and production-style practices."
        />

        <Stagger>
          <div className="grid gap-4">
            {portfolio.experience.map((e) => (
              <Item key={`${e.role}-${e.org}`}>
                <div className="glass glass-hover rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-2xl bg-white/7 border border-white/10 grid place-items-center">
                        <FiBriefcase className="text-lg text-slate-100/90" />
                      </div>
                      <div>
                        <div className="text-base font-semibold text-slate-50">{e.role}</div>
                        <div className="text-sm text-slate-300/75">{e.org}</div>
                      </div>
                    </div>
                    <div className="text-sm text-slate-300/75">{e.duration}</div>
                  </div>

                  <ul className="mt-5 grid gap-2 text-sm text-slate-200/80">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/35 shrink-0" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Item>
            ))}
          </div>
        </Stagger>
      </Container>
    </section>
  )
}

