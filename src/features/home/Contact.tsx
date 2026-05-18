import { MapPin, Clock, Phone, Envelope } from '@phosphor-icons/react'
import { Button } from '../../components/ui/Button'

const INFO = [
  { icon: MapPin, label: 'Location', val: 'Cantonments Sports Complex,\nAccra, Greater Accra' },
  { icon: Clock, label: 'Opening hours', val: 'Monday – Friday: 6am – 10pm\nWeekends: 7am – 10pm' },
  { icon: Phone, label: 'Phone / WhatsApp', val: '+233 55 123 4567' },
  { icon: Envelope, label: 'Email', val: 'hello@smashpadel.com.gh' },
]

export function Contact() {
  return (
    <section id="contact" className="max-w-[1400px] mx-auto px-12 py-24">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-lime mb-3">Find us</p>
      <h2 className="text-[clamp(36px,4vw,52px)] font-black tracking-[-0.04em] leading-[1.0] mb-12">Come play.</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-start">
        <div>
          <div className="flex flex-col gap-5 mb-6">
            {INFO.map(({ icon: Icon, label, val }) => (
              <div key={label} className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-lime/[0.08] border border-lime/15 flex items-center justify-center flex-shrink-0">
                  <Icon size={17} className="text-lime" weight="duotone" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/35 mb-0.5">{label}</p>
                  <p className="text-[13px] text-white/65 leading-[1.6] whitespace-pre-line">{val}</p>
                </div>
              </div>
            ))}
          </div>
          <div
            className="bg-ink-3 border border-white/[0.08] rounded-2xl h-[180px] flex items-center justify-center cursor-pointer hover:border-lime/30 transition-colors"
            onClick={() => window.open('https://maps.google.com/?q=Cantonments+Accra', '_blank')}
          >
            <div className="text-center text-white/30 text-[13px]">
              <MapPin size={28} className="mx-auto mb-2 opacity-40" />
              Cantonments, Accra<br />
              <span className="text-[11px]">Click to open in Google Maps</span>
            </div>
          </div>
        </div>
        <div className="bg-ink-3 border border-white/[0.08] rounded-2xl p-6">
          <h3 className="text-[14px] font-bold mb-5 tracking-tight">Send us a message</h3>
          <div className="flex flex-col gap-3.5">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-white/35 mb-1.5">Name</label>
              <input className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-3 py-2.5 text-[13px] text-white outline-none focus:border-lime/45 transition-colors placeholder:text-white/18" placeholder="Your full name" />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-white/35 mb-1.5">Phone / Email</label>
              <input className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-3 py-2.5 text-[13px] text-white outline-none focus:border-lime/45 transition-colors placeholder:text-white/18" placeholder="+233 or email address" />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-white/35 mb-1.5">Message</label>
              <textarea rows={3} className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-3 py-2.5 text-[13px] text-white outline-none focus:border-lime/45 transition-colors resize-none placeholder:text-white/18 font-sans" placeholder="Ask about memberships, events, coaching..." />
            </div>
            <Button fullWidth>Send message</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
