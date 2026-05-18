import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { BookingWidget } from '../booking/BookingWidget'
import { Button } from '../../components/ui/Button'

const STATS = [
  { val: '4+', unit: '', lab: 'Padel courts' },
  { val: '6am', unit: '–10pm', lab: 'Daily hours' },
  { val: 'GHS', unit: ' 180', lab: 'From / hour' },
]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } } satisfies Variants
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 200, damping: 22 } } } satisfies Variants

export function Hero() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="booking" className="max-w-[1400px] mx-auto px-12 grid grid-cols-1 lg:grid-cols-[1fr_460px] gap-0 min-h-[92dvh] items-center">
      {/* Left */}
      <motion.div variants={container} initial="hidden" animate="show" className="pr-0 lg:pr-14">
        <motion.div variants={item} className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-lime mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse_dot" />
          Now open in Accra
        </motion.div>
        <motion.h1 variants={item} className="text-[clamp(52px,5.5vw,76px)] font-black leading-[0.92] tracking-[-0.045em] mb-6">
          Play padel.<br />
          <em className="not-italic text-lime">No calls.</em><br />
          No hassle.
        </motion.h1>
        <motion.p variants={item} className="text-[15px] text-white/50 leading-[1.7] max-w-[400px] mb-9">
          Accra's premium padel experience. Pick your court, choose your time, and show up ready to play — all in under 60 seconds.
        </motion.p>
        <motion.div variants={item} className="flex items-center gap-3.5">
          <Button size="lg" onClick={() => scrollTo('booking')}>Book now</Button>
          <Button variant="ghost" size="lg" onClick={() => scrollTo('courts')}>See our courts</Button>
        </motion.div>
        <motion.div variants={item} className="flex gap-8 mt-10 pt-8 border-t border-white/[0.08]">
          {STATS.map((s) => (
            <div key={s.lab}>
              <div className="text-[28px] font-black tracking-[-0.035em]">
                {s.val}<span className="text-lime">{s.unit}</span>
              </div>
              <div className="text-[11px] text-white/40 mt-0.5 uppercase tracking-widest">{s.lab}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Right — Booking widget */}
      <motion.div
        initial={{ opacity: 0, x: 32 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.25, type: 'spring' as const, stiffness: 160, damping: 24 }}
        className="mt-12 lg:mt-0"
      >
        <BookingWidget />
      </motion.div>
    </section>
  )
}
