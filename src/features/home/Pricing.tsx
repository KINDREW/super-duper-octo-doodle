import { motion } from 'framer-motion'
import { Check } from '@phosphor-icons/react'
import { Button } from '../../components/ui/Button'

const PLANS = [
  {
    name: 'Drop-in', price: 'GHS 180', sub: '– 340 / session (1–2 hrs)', featured: false,
    items: ['Any available court', 'Online booking', 'Racket hire available', 'MoMo & card accepted'],
    cta: 'Book a session', ctaAction: 'booking',
  },
  {
    name: 'Monthly pass', price: 'GHS 950', sub: '/ month · up to 8 sessions', featured: true,
    badge: 'Most popular',
    items: ['Priority court access', '8 sessions / month', 'Free racket hire', 'Guest passes (2/mo)', 'Locker storage'],
    cta: 'Get started', ctaAction: 'contact',
  },
  {
    name: 'Corporate', price: 'Custom', sub: 'for teams & events', featured: false,
    items: ['Exclusive court blocks', 'Tournament hosting', 'Coaching sessions', 'Catering options'],
    cta: 'Talk to us', ctaAction: 'contact',
  },
]

export function Pricing() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="pricing" className="max-w-[1400px] mx-auto px-12 py-24">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-lime mb-3">Pricing</p>
      <h2 className="text-[clamp(36px,4vw,52px)] font-black tracking-[-0.04em] leading-[1.0] mb-4">Simple, honest pricing.</h2>
      <p className="text-[14px] text-white/45 leading-[1.75] max-w-[480px] mb-12">Pay per session or save more with a membership. No hidden fees, no surprises.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PLANS.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.1, type: 'spring', stiffness: 180, damping: 22 }}
            className={`relative bg-ink-3 border rounded-2xl p-6 ${plan.featured ? 'border-lime/35 bg-lime/[0.03]' : 'border-white/[0.08]'}`}
          >
            {plan.badge && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-lime text-ink text-[10px] font-black px-3.5 py-1 rounded-full uppercase tracking-widest whitespace-nowrap">
                {plan.badge}
              </div>
            )}
            <p className="text-[11px] font-bold text-white/40 uppercase tracking-[0.12em] mb-3">{plan.name}</p>
            <p className="text-[38px] font-black tracking-[-0.045em] leading-none mb-1">{plan.price}</p>
            <p className="text-[12px] text-white/35 mb-5">{plan.sub}</p>
            <ul className="flex flex-col gap-2.5 mb-6">
              {plan.items.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-[13px] text-white/55">
                  <Check size={15} weight="bold" className="text-lime flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Button
              variant={plan.featured ? 'primary' : 'outline'}
              fullWidth
              onClick={() => scrollTo(plan.ctaAction)}
            >
              {plan.cta}
            </Button>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
