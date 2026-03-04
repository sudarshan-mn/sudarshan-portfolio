import { useState } from 'react'
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import Container from './Container.jsx'
import SectionHeading from './SectionHeading.jsx'
import { Reveal } from './Reveal.jsx'
import { portfolio } from '../data/portfolio.js'

function InfoCard({ Icon, label, value, href }) {
  return (
    <a
      className="glass glass-hover rounded-3xl p-5 block"
      href={href}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noreferrer' : undefined}
    >
      <div className="flex items-start gap-3">
        <div className="h-10 w-10 rounded-2xl bg-white/7 border border-white/10 grid place-items-center">
          <Icon className="text-lg text-slate-100/90" />
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-slate-300/70">{label}</div>
          <div className="mt-1 text-sm text-slate-100/90 break-all">{value}</div>
        </div>
      </div>
    </a>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const socials = [
    { label: 'LinkedIn', href: portfolio.links.linkedin, Icon: FiLinkedin },
    { label: 'GitHub', href: portfolio.links.github, Icon: FiGithub },
    { label: 'LeetCode', href: portfolio.links.leetcode, Icon: SiLeetcode },
  ]

  const onSubmit = (e) => {
    e.preventDefault()

    const subject = encodeURIComponent(`Portfolio contact from ${form.name || 'Visitor'}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`,
    )
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section py-14 sm:py-18">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build something solid"
            subtitle="Reach out for collaboration, backend roles, or project discussions."
          />
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 grid gap-3">
            <InfoCard Icon={FiMail} label="Email" value={portfolio.email} href={`mailto:${portfolio.email}`} />
            <InfoCard Icon={FiPhone} label="Phone" value={portfolio.phone} href={`tel:${portfolio.phone.replace(/\s/g, '')}`} />
            <InfoCard Icon={FiMapPin} label="Location" value={portfolio.location} href="https://www.google.com/maps/search/?api=1&query=Bangalore%2C%20India" />

            <div className="glass rounded-3xl p-5">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-300/70">
                Socials
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    className="btn"
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    title={label}
                  >
                    <Icon /> {label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="glass rounded-3xl p-6 sm:p-7">
              <form className="grid gap-4" onSubmit={onSubmit}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="grid gap-2">
                    <span className="text-xs uppercase tracking-[0.2em] text-slate-300/70">
                      Name
                    </span>
                    <input
                      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-400/60 outline-none focus:border-white/20 focus:bg-white/6"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      required
                    />
                  </label>

                  <label className="grid gap-2">
                    <span className="text-xs uppercase tracking-[0.2em] text-slate-300/70">
                      Email
                    </span>
                    <input
                      type="email"
                      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-400/60 outline-none focus:border-white/20 focus:bg-white/6"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      required
                    />
                  </label>
                </div>

                <label className="grid gap-2">
                  <span className="text-xs uppercase tracking-[0.2em] text-slate-300/70">
                    Message
                  </span>
                  <textarea
                    className="min-h-[140px] resize-y rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-400/60 outline-none focus:border-white/20 focus:bg-white/6"
                    placeholder="Tell me about your project or role..."
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    required
                  />
                </label>

                <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                  <p className="text-xs text-slate-300/70">
                    Submitting will open your email client.
                  </p>
                  <button type="submit" className="btn btn-primary">
                    Send message <FiSend />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

