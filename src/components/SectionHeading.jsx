export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-8">
      {eyebrow ? (
        <p className="text-xs tracking-[0.25em] uppercase text-slate-300/70">{eyebrow}</p>
      ) : null}
      <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-slate-50">{title}</h2>
      {subtitle ? (
        <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300/80">
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}

