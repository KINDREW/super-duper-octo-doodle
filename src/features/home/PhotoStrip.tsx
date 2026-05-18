import { motion } from 'framer-motion'

const PHOTOS = [
  { src: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=900&q=80', label: 'The Arena — Court 1', wide: true },
  { src: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=500&q=80', label: 'The Open — Court 3', wide: false },
  { src: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=500&q=80', label: 'The View — Court 4', wide: false },
]

export function PhotoStrip() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-2.5 px-12 pb-12 max-w-[1400px] mx-auto">
      {PHOTOS.map(({ src, label }) => (
        <motion.div key={label} className="relative rounded-2xl overflow-hidden h-[220px] md:h-[240px]" whileHover="hover">
          <motion.img
            src={src}
            alt={label}
            className="w-full h-full object-cover"
            variants={{ hover: { scale: 1.04 } }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            loading="lazy"
          />
          <div className="absolute bottom-3 left-3 text-[11px] font-bold uppercase tracking-[0.1em] bg-black/55 backdrop-blur-sm px-3 py-1 rounded-full text-white/80">
            {label}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
