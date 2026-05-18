import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { format } from 'date-fns'
import { useBookingStore } from '../../store/bookingStore'
import { COURTS, calcPrice } from '../../lib/courts'
import { BookingCalendar } from './BookingCalendar'
import { Button } from '../../components/ui/Button'
import { cn } from '../../lib/utils'

const PRESETS = [1, 1.5, 2, 3]

export function BookingWidget() {
  const { court, date, slot, hours, setCourt, setDate, setSlot, setHours, setStep } = useBookingStore()
  const [customHours, setCustomHours] = useState('')

  const handleCustom = (v: string) => {
    setCustomHours(v)
    const n = parseFloat(v)
    if (n > 0 && n <= 8) setHours(n)
  }

  const isCustomActive = !PRESETS.includes(hours)

  return (
    <div className="bg-ink-3 border border-white/[0.08] rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="px-5 pt-4 pb-3 border-b border-white/[0.08]">
        <p className="text-[14px] font-bold tracking-tight">Book a session</p>
        <p className="text-[11px] text-white/40 mt-0.5">Select date, time &amp; duration</p>
      </div>

      {/* Court tabs */}
      <div className="flex gap-1.5 px-5 py-3 border-b border-white/[0.08] flex-wrap">
        {COURTS.map((c) => (
          <button
            key={c.id}
            onClick={() => setCourt(c)}
            className={cn(
              'text-[12px] font-semibold px-3.5 py-1.5 rounded-full border-none cursor-pointer transition-colors duration-130',
              court?.id === c.id ? 'bg-lime text-ink' : 'text-white/40 bg-transparent hover:text-white/70',
            )}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Calendar */}
      <BookingCalendar selected={date} onSelect={setDate} />

      {/* Slots */}
      <div className="px-5 pb-3">
        <p className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-2">
          {date ? `Available — ${format(date, 'MMM d')}` : 'Available times'}
        </p>
        {!date ? (
          <p className="text-[12px] text-white/30 py-2">Select a date first</p>
        ) : (
          <div className="grid grid-cols-3 gap-1.5">
            <AnimatePresence mode="popLayout">
              {court?.slots.map((s, i) => {
                const isFull = court.fullSlots.includes(s)
                const isSel = slot === s
                return (
                  <motion.button
                    key={s}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.025, type: 'spring', stiffness: 300, damping: 25 }}
                    disabled={isFull}
                    onClick={() => !isFull && setSlot(s)}
                    className={cn(
                      'text-[11px] font-semibold py-1.5 rounded-lg text-center cursor-pointer border transition-colors duration-100',
                      isFull && 'opacity-30 cursor-not-allowed line-through border-white/[0.06] bg-transparent text-white/40',
                      isSel && 'bg-lime border-lime text-ink font-black',
                      !isFull && !isSel && 'bg-white/[0.04] border-white/[0.08] text-white/60 hover:bg-white/[0.09] hover:text-white',
                    )}
                  >
                    {s}{isFull ? ' Full' : ''}
                  </motion.button>
                )
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Duration */}
      <div className="px-5 py-3 border-t border-white/[0.08]">
        <p className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-2">Duration</p>
        <div className="flex items-center gap-2 flex-wrap">
          {PRESETS.map((h) => (
            <button
              key={h}
              onClick={() => { setHours(h); setCustomHours('') }}
              className={cn(
                'text-[11px] font-semibold px-3.5 py-1.5 rounded-full border cursor-pointer transition-colors duration-100',
                hours === h && !isCustomActive
                  ? 'bg-lime/10 text-lime border-lime/40'
                  : 'bg-transparent border-white/10 text-white/40 hover:text-white/60',
              )}
            >
              {h === 1 ? '1 hr' : `${h} hrs`}
            </button>
          ))}
          <div className="flex items-center gap-1.5">
            <input
              type="number"
              min={0.5}
              max={8}
              step={0.5}
              placeholder="?"
              value={customHours}
              onChange={(e) => handleCustom(e.target.value)}
              className={cn(
                'w-12 bg-white/[0.05] border rounded-lg px-2 py-1.5 text-[12px] text-white text-center font-mono transition-colors duration-150 outline-none',
                isCustomActive ? 'border-lime/40 text-lime' : 'border-white/10',
                'focus:border-lime/50',
              )}
            />
            <span className="text-[11px] text-white/30">hrs</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-white/[0.08] flex items-center justify-between">
        <div>
          <span className="text-[15px] font-black tracking-tight">GHS {calcPrice(hours)}</span>
          <span className="text-[11px] text-white/35 ml-1">/ session</span>
        </div>
        <Button
          size="sm"
          disabled={!date || !slot}
          onClick={() => setStep('details')}
        >
          Continue →
        </Button>
      </div>
    </div>
  )
}
