import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from '@phosphor-icons/react'

const FAQS = [
  { q: 'Do I need to bring my own racket?', a: 'Rackets are available to hire at reception for GHS 20/session. We recommend booking ahead to guarantee availability on busy days.' },
  { q: 'Can I cancel or reschedule?', a: 'Cancellations more than 24 hours before the session receive a full refund. Reschedules can be made up to 6 hours before your slot at no charge.' },
  { q: 'How many players per court?', a: 'Padel is played 2v2, so each court booking covers 4 players. Drop-in partner matching is available on request.' },
  { q: 'Is coaching available?', a: 'Yes — certified coaches are available for private and group lessons. Contact us to schedule or add coaching to a booking.' },
  { q: 'What payment methods do you accept?', a: 'MTN MoMo, Vodafone Cash, AirtelTigo Money, Visa/Mastercard, and cash at reception.' },
  { q: 'Can I book for a private event?', a: 'Absolutely. We host corporate events, birthday sessions and tournaments. Reach out via the contact form for a custom quote.' },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="max-w-[1400px] mx-auto px-12 py-24">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-lime mb-3">FAQ</p>
      <h2 className="text-[clamp(36px,4vw,52px)] font-black tracking-[-0.04em] leading-[1.0] mb-12">Questions answered.</h2>
      <div className="max-w-[700px] flex flex-col">
        {FAQS.map((faq, i) => (
          <div key={i} className="border-b border-white/[0.08]">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between gap-4 py-5 text-left bg-transparent border-none cursor-pointer"
            >
              <span className="text-[14px] font-semibold tracking-tight">{faq.q}</span>
              <motion.div
                animate={{ rotate: open === i ? 45 : 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              >
                <Plus size={18} weight="bold" className={open === i ? 'text-lime' : 'text-white/35'} />
              </motion.div>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  className="overflow-hidden"
                >
                  <p className="text-[13px] text-white/42 leading-[1.75] pb-5">{faq.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  )
}
