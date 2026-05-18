const ITEMS = ['Premium padel courts', 'Book in 60 seconds', '4 courts available', 'Cantonments, Accra', 'Open 6am – 10pm', 'MoMo accepted', 'Pro-grade turf', 'Glass panoramic walls']

export function Marquee() {
  return (
    <div className="border-t border-b border-white/[0.08] py-3 overflow-hidden whitespace-nowrap">
      <div className="inline-flex animate-marquee">
        {[...ITEMS, ...ITEMS].map((text, i) => (
          <span key={i} className="inline-flex items-center gap-2.5 px-7 text-[11px] font-bold uppercase tracking-[0.12em] text-white/30">
            {text} <span className="text-lime">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
