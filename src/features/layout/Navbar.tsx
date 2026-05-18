import { motion } from 'framer-motion'
import { Button } from '../../components/ui/Button'

const links = [
  { label: 'How it works', href: '#how' },
  { label: 'Courts', href: '#courts' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className="sticky top-0 z-50 flex items-center justify-between px-12 py-4 border-b border-white/[0.08] bg-ink/90 backdrop-blur-xl"
    >
      <div className="text-[17px] font-extrabold tracking-tight">
        SMASH<span className="text-lime">.</span>PADEL
      </div>
      <div className="hidden md:flex items-center gap-7">
        {links.map((l) => (
          <button
            key={l.href}
            onClick={() => scrollTo(l.href.slice(1))}
            className="text-[13px] text-white/50 hover:text-white transition-colors duration-150 cursor-pointer bg-transparent border-none"
          >
            {l.label}
          </button>
        ))}
      </div>
      <Button size="sm" onClick={() => scrollTo('booking')}>
        Book a court
      </Button>
    </motion.nav>
  )
}
