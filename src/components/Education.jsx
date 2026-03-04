import Container from './Container.jsx'
import SectionHeading from './SectionHeading.jsx'
import { Item, Stagger } from './Reveal.jsx'
import { portfolio } from '../data/portfolio.js'
import { FiBookOpen } from 'react-icons/fi'

export default function Education() {
  return (
    <section id="education" className="section py-14 sm:py-18">
      <Container>
        <SectionHeading
          eyebrow="Education"
          title="Strong CS fundamentals"
          subtitle="Formal engineering education with continuous learning through projects and practice."
        />

        <Stagger>
          <div className="grid md:grid-cols-2 gap-4">
            {portfolio.education.map((e) => (
              <Item key={`${e.degree}-${e.org}`}>
                <div className="glass glass-hover rounded-3xl p-6 sm:p-7 h-full">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-2xl bg-white/7 border border-white/10 grid place-items-center">
                      <FiBookOpen className="text-lg text-slate-100/90" />
                    </div>
                    <div className="flex-1">
                      <div className="text-base font-semibold text-slate-50">{e.degree}</div>
                      {e.field ? (
                        <div className="text-sm text-slate-300/75">{e.field}</div>
                      ) : null}
                      <div className="mt-2 text-sm text-slate-200/85">{e.org}</div>
                      <div className="mt-1 text-sm text-slate-300/75">{e.duration}</div>
                      <div className="mt-3 text-sm text-slate-300/80">{e.meta}</div>
                    </div>
                  </div>
                </div>
              </Item>
            ))}
          </div>
        </Stagger>
      </Container>
    </section>
  )
}

