import Container from './Container.jsx'
import SectionHeading from './SectionHeading.jsx'
import { Item, Stagger } from './Reveal.jsx'
import { portfolio } from '../data/portfolio.js'
import { FiAward, FiExternalLink } from 'react-icons/fi'

export default function Certificates() {
  return (
    <section id="certificates" className="section py-14 sm:py-18">
      <Container>
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials"
          subtitle="Certifications that reflect full stack and cloud fundamentals."
        />

        <Stagger>
          <div className="grid md:grid-cols-2 gap-4">
            {portfolio.certifications.map((c) => (
              <Item key={c.title}>
                <div className="glass glass-hover rounded-3xl p-6 sm:p-7 h-full flex flex-col">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-2xl bg-white/7 border border-white/10 grid place-items-center">
                      <FiAward className="text-lg text-slate-100/90" />
                    </div>
                    <div className="flex-1">
                      <div className="text-base font-semibold text-slate-50">{c.title}</div>
                      <div className="mt-2 text-sm text-slate-300/75 break-all">{c.link}</div>
                    </div>
                  </div>

                  <div className="mt-5">
                    <a className="btn btn-primary" href={c.link} target="_blank" rel="noreferrer">
                      View <FiExternalLink />
                    </a>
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

