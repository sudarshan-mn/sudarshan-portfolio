import { motion as Motion } from 'framer-motion'

const easeOut = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 18, className = '' }) {
  return (
    <Motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: easeOut, delay }}
    >
      {children}
    </Motion.div>
  )
}

export function Stagger({
  children,
  delayChildren = 0.1,
  staggerChildren = 0.08,
  className = '',
}) {
  return (
    <Motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { staggerChildren, delayChildren },
        },
      }}
    >
      {children}
    </Motion.div>
  )
}

export function Item({ children, className = '' }) {
  return (
    <Motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 14 },
        show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: easeOut } },
      }}
    >
      {children}
    </Motion.div>
  )
}

