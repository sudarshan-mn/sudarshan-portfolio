import Container from './Container.jsx'
import SectionHeading from './SectionHeading.jsx'
import { Item, Stagger } from './Reveal.jsx'
import { portfolio } from '../data/portfolio.js'

function SkillChip({ label }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200/80">
      {label}
    </span>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section py-14 sm:py-18">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="Tools and technologies I use"
          subtitle="Backend-first stack with a modern React UI layer—focused on security, scalability, and clean APIs."
        />

        <Stagger>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {portfolio.skills.map((block) => (
              <Item key={block.group}>
                <div className="glass glass-hover rounded-3xl p-6 h-full">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm font-semibold text-slate-50">{block.group}</div>
                    <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {block.items.map((x) => (
                      <SkillChip key={x} label={x} />
                    ))}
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

