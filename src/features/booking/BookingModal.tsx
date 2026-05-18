import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, CreditCard, Money, DeviceMobile } from '@phosphor-icons/react'
import { useForm } from 'react-hook-form'
import { format } from 'date-fns'
import { useBookingStore } from '../../store/bookingStore'
import { calcPrice, formatHours } from '../../lib/courts'
import type { BookingDetails } from '../../types'
import { Button } from '../../components/ui/Button'
import { cn } from '../../lib/utils'

function BookingSummary() {
  const { court, date, slot, hours } = useBookingStore()
  return (
    <div className="bg-lime/[0.06] border border-lime/20 rounded-xl px-4 py-3 text-[12px] text-white/55 leading-relaxed mb-5">
      <span className="text-lime font-bold">{court?.name} — {court?.label}</span>
      {' · '}{date ? format(date, 'MMM d, yyyy') : '—'}
      {' · '}{slot}
      {' · '}{formatHours(hours)}
      {' · '}
      <span className="text-lime font-bold">GHS {calcPrice(hours)}</span>
    </div>
  )
}

function DetailsStep() {
  const { setDetails, setStep } = useBookingStore()
  const { register, handleSubmit, formState: { errors } } = useForm<BookingDetails>()

  const onSubmit = (data: BookingDetails) => {
    setDetails(data)
    setStep('payment-method')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <BookingSummary />
      <div className="flex flex-col gap-3">
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5">Full name</label>
          <input
            {...register('name', { required: true })}
            placeholder="Kwame Mensah"
            className={cn(
              'w-full bg-white/[0.05] border rounded-lg px-3 py-2.5 text-[13px] text-white outline-none transition-colors',
              errors.name ? 'border-red-500/50' : 'border-white/10 focus:border-lime/50',
            )}
          />
          {errors.name && <p className="text-[11px] text-red-400 mt-1">Please enter your name</p>}
        </div>
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5">Email address</label>
          <input
            {...register('email', { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })}
            type="email"
            placeholder="you@example.com"
            className={cn(
              'w-full bg-white/[0.05] border rounded-lg px-3 py-2.5 text-[13px] text-white outline-none transition-colors',
              errors.email ? 'border-red-500/50' : 'border-white/10 focus:border-lime/50',
            )}
          />
          {errors.email && <p className="text-[11px] text-red-400 mt-1">Please enter a valid email</p>}
        </div>
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5">Phone number</label>
          <input
            {...register('phone', { required: true })}
            type="tel"
            placeholder="+233 5X XXX XXXX"
            className={cn(
              'w-full bg-white/[0.05] border rounded-lg px-3 py-2.5 text-[13px] text-white outline-none transition-colors',
              errors.phone ? 'border-red-500/50' : 'border-white/10 focus:border-lime/50',
            )}
          />
          {errors.phone && <p className="text-[11px] text-red-400 mt-1">Please enter your phone number</p>}
        </div>
      </div>
      <div className="flex flex-col gap-2 mt-5">
        <Button type="submit" fullWidth>Continue to payment →</Button>
        <Button variant="ghost" fullWidth type="button" onClick={() => useBookingStore.getState().setStep('idle')}>Back</Button>
      </div>
    </form>
  )
}

const PAY_OPTIONS = [
  { id: 'online' as const, icon: DeviceMobile, title: 'Pay online', sub: 'MoMo or card. Instant confirmation.' },
  { id: 'onsite' as const, icon: Money, title: 'Pay on arrival', sub: 'Cash at reception when you arrive.' },
]

function PaymentMethodStep() {
  const { paymentMethod, setPaymentMethod, setStep, confirmPayment } = useBookingStore()

  const confirm = () => {
    if (!paymentMethod) return
    if (paymentMethod === 'online') setStep('pay-online')
    else confirmPayment()
  }

  return (
    <>
      <BookingSummary />
      <p className="text-[13px] font-bold mb-4 tracking-tight">How would you like to pay?</p>
      <div className="grid grid-cols-2 gap-3 mb-5">
        {PAY_OPTIONS.map(({ id, icon: Icon, title, sub }) => (
          <motion.button
            key={id}
            whileTap={{ scale: 0.97 }}
            onClick={() => setPaymentMethod(id)}
            className={cn(
              'bg-white/[0.04] border rounded-xl p-4 text-left cursor-pointer transition-colors duration-130',
              paymentMethod === id ? 'border-lime/40 bg-lime/[0.06]' : 'border-white/[0.08] hover:border-white/20',
            )}
          >
            <Icon size={22} className="text-lime mb-2" />
            <p className="text-[12px] font-bold mb-1">{title}</p>
            <p className="text-[11px] text-white/40 leading-snug">{sub}</p>
          </motion.button>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <Button fullWidth disabled={!paymentMethod} onClick={confirm}>Confirm →</Button>
        <Button variant="ghost" fullWidth onClick={() => setStep('details')}>Back</Button>
      </div>
    </>
  )
}

const PAYMENT_BUTTONS = [
  { label: 'MTN Mobile Money', cls: 'border-yellow-400/30 text-yellow-400 hover:bg-yellow-400/5' },
  { label: 'Vodafone Cash', cls: 'border-red-400/30 text-red-400 hover:bg-red-400/5' },
  { label: 'Visa / Mastercard', cls: 'border-lime/30 text-lime hover:bg-lime/5' },
]

function PayOnlineStep() {
  const { hours, confirmPayment, setStep } = useBookingStore()
  return (
    <>
      <div className="text-center mb-6">
        <div className="text-[42px] font-black tracking-tighter text-lime leading-none mb-1">GHS {calcPrice(hours)}</div>
        <p className="text-[13px] text-white/40">Choose your payment method</p>
      </div>
      <div className="flex flex-col gap-2.5 mb-4">
        {PAYMENT_BUTTONS.map(({ label, cls }) => (
          <motion.button
            key={label}
            whileTap={{ scale: 0.97 }}
            onClick={confirmPayment}
            className={cn(
              'w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border text-[13px] font-bold cursor-pointer bg-transparent transition-colors duration-130',
              cls,
            )}
          >
            <CreditCard size={16} weight="bold" />
            {label}
          </motion.button>
        ))}
      </div>
      <Button variant="ghost" fullWidth onClick={() => setStep('payment-method')}>← Back</Button>
    </>
  )
}

function SuccessStep() {
  const { details, court, date, slot, hours, ref, reset } = useBookingStore()
  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="text-[52px] text-lime mb-4"
      >
        <CheckCircle weight="fill" size={52} className="mx-auto text-lime" />
      </motion.div>
      <h3 className="text-[20px] font-black tracking-tight mb-2">You're booked!</h3>
      <p className="text-[13px] text-white/45 leading-relaxed mb-5 max-w-[280px] mx-auto">
        Confirmation sent to <strong className="text-white">{details?.email}</strong>. See you on court!
      </p>
      <div className="bg-lime/[0.06] border border-lime/20 rounded-xl px-4 py-3 text-[12px] text-white/55 leading-relaxed text-left mb-5">
        <div><span className="text-lime font-bold">Ref:</span> {ref}</div>
        <div><span className="text-lime font-bold">Court:</span> {court?.name} — {court?.label}</div>
        <div><span className="text-lime font-bold">Date:</span> {date ? format(date, 'MMMM d, yyyy') : '—'} at {slot}</div>
        <div><span className="text-lime font-bold">Duration:</span> {formatHours(hours)}</div>
        <div><span className="text-lime font-bold">Name:</span> {details?.name}</div>
      </div>
      <Button fullWidth onClick={reset}>Done</Button>
    </div>
  )
}

const STEP_TITLES: Record<string, { title: string; sub: string }> = {
  details: { title: 'Your details', sub: "We'll send your confirmation here" },
  'payment-method': { title: 'How would you like to pay?', sub: 'Online now or cash when you arrive' },
  'pay-online': { title: 'Complete payment', sub: 'Choose your preferred method' },
  success: { title: '', sub: '' },
}

export function BookingModal() {
  const { step, setStep } = useBookingStore()
  const isOpen = step !== 'idle'

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape' && isOpen) setStep('idle') }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isOpen, setStep])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md px-4"
          onClick={(e) => { if (e.target === e.currentTarget) setStep('idle') }}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            className="bg-[#141414] border border-white/[0.10] rounded-2xl w-full max-w-[440px] max-h-[90vh] overflow-y-auto"
          >
            {step !== 'success' && (
              <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-white/[0.08]">
                <div>
                  <p className="text-[15px] font-bold tracking-tight">{STEP_TITLES[step]?.title}</p>
                  <p className="text-[11px] text-white/40 mt-0.5">{STEP_TITLES[step]?.sub}</p>
                </div>
                <button onClick={() => setStep('idle')} className="text-white/30 hover:text-white transition-colors bg-transparent border-none cursor-pointer mt-0.5">
                  <X size={18} weight="bold" />
                </button>
              </div>
            )}
            <div className="px-6 py-5">
              <AnimatePresence mode="wait">
                {step === 'details' && <motion.div key="details" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.18 }}><DetailsStep /></motion.div>}
                {step === 'payment-method' && <motion.div key="pay-method" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.18 }}><PaymentMethodStep /></motion.div>}
                {step === 'pay-online' && <motion.div key="pay-online" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.18 }}><PayOnlineStep /></motion.div>}
                {step === 'success' && <motion.div key="success" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}><SuccessStep /></motion.div>}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
