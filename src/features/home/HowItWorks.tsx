import { motion } from 'framer-motion'
import { CalendarCheck, CreditCard, PersonSimpleRun } from '@phosphor-icons/react'

const STEPS = [
  { num: '01', Icon: CalendarCheck, title: 'Pick your slot', body: 'Choose a court, date, time and duration — presets or enter a custom number of hours.' },
  { num: '02', Icon: CreditCard, title: 'Confirm & pay', body: 'Enter your details, pay online via MoMo or card — or choose to pay cash when you arrive.' },
  { num: '03', Icon: PersonSimpleRun, title: 'Show up & play', body: 'Confirmation hits your email instantly. Arrive, show it at reception, and step straight on court.' },
]

export function HowItWorks() {
  return (
    <section id="how" className="max-w-[1400px] mx-auto px-12 py-24">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-lime mb-3">How it works</p>
      <h2 className="text-[clamp(36px,4vw,52px)] font-black tracking-[-0.04em] leading-[1.0] mb-4">Three steps.<br />You're on court.</h2>
      <p className="text-[14px] text-white/45 leading-[1.75] max-w-[480px] mb-12">No phone calls. No waiting. Book in under a minute and get back to what matters.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {STEPS.map(({ num, Icon, title, body }, i) => (
          <motion.div
            key={num}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.1, type: 'spring', stiffness: 180, damping: 22 }}
            className="relative bg-ink-3 border border-white/[0.08] rounded-2xl p-6 overflow-hidden group"
          >
            <motion.div
              className="absolute top-0 left-0 right-0 h-[2px] bg-lime origin-left"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            />
            <p className="text-[10px] font-bold text-lime uppercase tracking-[0.14em] mb-4">Step {num}</p>
            <Icon size={30} className="text-lime mb-3.5" weight="duotone" />
            <h3 className="text-[15px] font-bold tracking-tight mb-2">{title}</h3>
            <p className="text-[13px] text-white/42 leading-[1.7]">{body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
