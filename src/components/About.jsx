import Container from './Container.jsx'
import SectionHeading from './SectionHeading.jsx'
import { Reveal } from './Reveal.jsx'
import { portfolio } from '../data/portfolio.js'
import { FiShield, FiServer, FiZap } from 'react-icons/fi'

const highlights = [
  {
    title: 'Security-first APIs',
    desc: 'JWT auth, role-based access control, and Spring Security best practices.',
    Icon: FiShield,
  },
  {
    title: 'Backend architecture',
    desc: 'Clean modular design with maintainable service boundaries and layers.',
    Icon: FiServer,
  },
  {
    title: 'Performance mindset',
    desc: 'SLA tracking, audit trails, and scalable patterns for real systems.',
    Icon: FiZap,
  },
]

export default function About() {
  return (
    <section id="about" className="section py-14 sm:py-18">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="Backend-focused engineering with a product mindset"
            subtitle="I enjoy building production-style backend systems with strong security, clean API design, and scalable patterns."
          />
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <div className="glass rounded-3xl p-6 sm:p-7">
              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-200/85">
                {portfolio.about.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 grid gap-3">
            {highlights.map(({ title, desc, Icon }, idx) => (
              <Reveal key={title} delay={0.05 * idx}>
                <div className="glass glass-hover rounded-3xl p-5">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-2xl bg-white/7 border border-white/10 grid place-items-center">
                      <Icon className="text-lg text-slate-100/90" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-50">{title}</div>
                      <div className="mt-1 text-xs sm:text-sm text-slate-300/75 leading-relaxed">
                        {desc}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

