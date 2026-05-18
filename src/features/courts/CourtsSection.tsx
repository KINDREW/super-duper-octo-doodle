import { motion } from 'framer-motion'
import { COURTS } from '../../lib/courts'
import { House, Sun } from '@phosphor-icons/react'

export function CourtsSection() {
  return (
    <section id="courts" className="max-w-[1400px] mx-auto px-12 py-24">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-lime mb-3">Our courts</p>
      <h2 className="text-[clamp(36px,4vw,52px)] font-black tracking-[-0.04em] leading-[1.0] mb-4">Four courts.<br />World-class surfaces.</h2>
      <p className="text-[14px] text-white/45 leading-[1.75] max-w-[480px] mb-12">Every court built to international padel federation standards — panoramic glass walls, pro-grade turf.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {COURTS.map((court, i) => (
          <motion.div
            key={court.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.08, type: 'spring', stiffness: 180, damping: 22 }}
            className="bg-ink-3 border border-white/[0.08] rounded-2xl overflow-hidden group"
          >
            <div className="h-[180px] overflow-hidden relative">
              <motion.img
                src={court.image}
                alt={court.label}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                loading="lazy"
              />
            </div>
            <div className="p-5">
              <div className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] px-3 py-1 rounded-full mb-3 ${court.type === 'indoor' ? 'bg-lime/10 text-lime' : 'bg-white/[0.06] text-white/45'}`}>
                {court.type === 'indoor' ? <House size={12} weight="bold" /> : <Sun size={12} weight="bold" />}
                {court.type}
              </div>
              <h3 className="text-[16px] font-black tracking-tight mb-1.5">{court.name} — {court.label}</h3>
              <p className="text-[12px] text-white/38 leading-[1.65] mb-3.5">{court.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {court.features.map((f) => (
                  <span key={f} className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-white/40">{f}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
