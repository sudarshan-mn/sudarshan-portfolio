import Container from './Container.jsx'
import SectionHeading from './SectionHeading.jsx'
import { Item, Stagger } from './Reveal.jsx'
import { portfolio } from '../data/portfolio.js'
import { FiTrendingUp } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'

export default function Achievements() {
  return (
    <section id="achievements" className="section py-14 sm:py-18">
      <Container>
        <SectionHeading
          eyebrow="Achievements"
          title="Consistent practice and growth"
          subtitle="I keep improving through DSA practice, system design learning, and real projects."
        />

        <Stagger>
          <div className="grid lg:grid-cols-12 gap-4">
            <Item className="lg:col-span-8">
              <div className="glass glass-hover rounded-3xl p-6 sm:p-7">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-2xl bg-white/7 border border-white/10 grid place-items-center">
                    <FiTrendingUp className="text-lg text-slate-100/90" />
                  </div>
                  <div className="flex-1">
                    <div className="text-base font-semibold text-slate-50">Highlights</div>
                    <ul className="mt-4 grid gap-2 text-sm text-slate-200/80">
                      {portfolio.achievements.map((a) => (
                        <li key={a} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/35 shrink-0" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Item>

            <Item className="lg:col-span-4">
              <div className="glass glass-hover rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-2xl bg-white/7 border border-white/10 grid place-items-center">
                      <SiLeetcode className="text-lg text-slate-100/90" />
                    </div>
                    <div>
                      <div className="text-base font-semibold text-slate-50">LeetCode</div>
                      <div className="text-sm text-slate-300/75">DSA practice profile</div>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-200/80">
                    170+ problems solved with continued focus on patterns, problem solving, and
                    fundamentals.
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    className="btn btn-primary w-full"
                    href={portfolio.links.leetcode}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open profile
                  </a>
                </div>
              </div>
            </Item>
          </div>
        </Stagger>
      </Container>
    </section>
  )
}

